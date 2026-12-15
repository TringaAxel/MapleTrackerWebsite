#!/usr/bin/env node
// Checks that the three pages, analytics.js and analytics-events.json agree: every named element of a page is in the
// catalog, every event of the catalog is wired in its page, and the script sends what the catalog says.
// Run from the repository root: node tools/check-analytics.mjs

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ARTICLES, articleSlug } from "./articles.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = file => readFileSync(join(root, file), "utf8");
const catalog = JSON.parse(read("analytics-events.json"));
const script = read("analytics.js");
const problems = [];
const NAME = /^[A-Za-z0-9]+( [A-Za-z0-9]+)*$/;

// An element's action comes from its tag unless the page says otherwise, as in analytics.js.
function wiredEvents(html) {
  const found = [];
  for (const [, tagName, attributes] of html.matchAll(/<([a-z0-9]+)\b([^>]*\bdata-track="[^>]*)>/gi)) {
    const element = attributes.match(/\bdata-track="([^"]*)"/)[1];
    const stated = attributes.match(/\bdata-track-action="([^"]*)"/)?.[1];
    const isDetails = tagName.toLowerCase() === "details";
    if (isDetails && stated) problems.push(`"${element}": a <details> always sends Opened, so it takes no data-track-action`);
    found.push(`${element} : ${isDetails ? "Opened" : stated ?? "Clicked"}`);
  }
  return found;
}

const expected = events => events.flatMap(({ element, actions }) => actions.map(action => `${element} : ${action}`));

for (const { element, actions } of [...catalog.everyPage, ...catalog.pages.flatMap(page => page.events)]) {
  if (!NAME.test(element)) problems.push(`catalog: "${element}" is not a plain name`);
  for (const action of actions) if (!catalog.actions.includes(action)) problems.push(`catalog: "${element}" uses the unknown action "${action}"`);
}

// An article is not a source page: it is assembled by the build, so it is checked in the built site, in each language.
const built = mkdtempSync(join(tmpdir(), "maple-analytics-"));
execFileSync(process.execPath, [join(root, "tools/build-site.mjs"), built], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });

const checked = [];
for (const entry of catalog.pages) {
  const { page, file, article: slug, events } = entry;
  if (!NAME.test(page)) problems.push(`catalog: "${page}" is not a plain name`);
  if ((file === undefined) === (slug === undefined)) problems.push(`catalog: "${page}" must name exactly one of "file" and "article"`);
  if (file !== undefined) {
    checked.push({ page, events, where: file, html: read(file), script: /<script src="analytics\.js"><\/script>/ });
    continue;
  }
  const article = ARTICLES.find(item => item.slug === slug);
  if (!article) { problems.push(`catalog: "${page}" names the unknown article "${slug}"`); continue; }
  if (article.trackPage !== page) problems.push(`tools/articles.mjs: "${slug}" is tracked as "${article.trackPage}", the catalog says "${page}"`);
  for (const language of Object.keys(article.languages)) {
    const prefix = language === "en" ? "" : "fr/";
    const name = `${articleSlug(article, language)}.html`;
    checked.push({ page, events, where: `${prefix}${name}`, html: readFileSync(join(built, prefix, name), "utf8"),
      script: new RegExp(`<script src="${language === "en" ? "" : "\\.\\./"}analytics\\.js"><\\/script>`) });
  }
}
for (const article of ARTICLES) {
  if (!catalog.pages.some(entry => entry.article === article.slug)) problems.push(`tools/articles.mjs: "${article.slug}" has no entry in analytics-events.json`);
}

for (const { page, events, where, html, script: scriptTag } of checked) {
  const declared = html.match(/<body[^>]*\bdata-track-page="([^"]*)"/)?.[1];
  if (declared !== page) problems.push(`${where}: data-track-page is "${declared}", expected "${page}"`);
  if (!scriptTag.test(html)) problems.push(`${where}: analytics.js is not loaded`);

  const wanted = new Set(expected([...catalog.everyPage, ...events]));
  const wired = wiredEvents(html);
  for (const event of new Set(wired)) if (!wanted.has(event)) problems.push(`${where}: "${event}" is not in the catalog`);
  for (const event of wanted) if (!wired.includes(event)) problems.push(`${where}: "${event}" is in the catalog but no element sends it`);
}
rmSync(built, { recursive: true, force: true });

const everyEvent = script.match(/const EVERY_EVENT = (\{[^}]*\});/)?.[1];
if (!everyEvent || JSON.stringify(JSON.parse(everyEvent)) !== JSON.stringify(catalog.everyEvent)) {
  problems.push("analytics.js: EVERY_EVENT differs from everyEvent in the catalog");
}
const sentFrom = script.match(/const SENT_FROM = (\[[^\]]*\]);/)?.[1];
if (!sentFrom || JSON.stringify(JSON.parse(sentFrom)) !== JSON.stringify(catalog.sentFrom)) {
  problems.push("analytics.js: SENT_FROM differs from sentFrom in the catalog");
}
if (!script.includes(`: ${catalog.pageViewed}\``)) problems.push(`analytics.js: a page view is not named "${catalog.pageViewed}"`);
if (/document\.cookie|localStorage|sessionStorage|indexedDB/.test(script)) problems.push("analytics.js: the script must not touch cookies or browser storage");
if (!/^phc_[A-Za-z0-9_]+$/.test(script.match(/const PROJECT_TOKEN = "([^"]*)";/)?.[1] ?? "")) {
  problems.push("analytics.js: PROJECT_TOKEN must be a public phc_ token");
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
const count = catalog.pages.reduce((sum, { events }) => sum + 1 + expected([...catalog.everyPage, ...events]).length, 0);
console.log(`Pages, script and catalog agree: ${count} events.`);
