#!/usr/bin/env node
// Checks that the three pages and the i18n.js dictionaries agree.
// Run from the repository root: node tools/check-site.mjs

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGES = { home: "index.html", privacy: "privacy-policy.html", terms: "terms-of-service.html" };
const VOID_TAGS = new Set(["br", "img", "meta", "link", "input", "hr"]);
const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };

function loadDictionaries() {
  const source = readFileSync(join(root, "i18n.js"), "utf8");
  const start = source.indexOf("const shared");
  const end = source.indexOf("const STORES");
  if (start < 0 || end < 0) throw new Error("i18n.js: cannot find the dictionaries");
  return vm.runInNewContext(`${source.slice(start, end)}; ({ shared, pages })`);
}

function innerHtmlAt(html, tagName, contentStart) {
  const tag = new RegExp(`<(/?)${tagName}\\b[^>]*>`, "gi");
  tag.lastIndex = contentStart;
  let depth = 1;
  for (let match; (match = tag.exec(html)); ) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return html.slice(contentStart, match.index);
  }
  return null;
}

function elementsWithKeys(html) {
  const found = [];
  const openTag = /<([a-z0-9]+)\b([^>]*\bdata-i18n[^>]*)>/gi;
  for (let match; (match = openTag.exec(html)); ) {
    const [, tagName, attributes] = match;
    const read = name => attributes.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
    const inner = VOID_TAGS.has(tagName.toLowerCase()) ? null : innerHtmlAt(html, tagName, openTag.lastIndex);
    found.push({
      text: read("data-i18n"),
      html: read("data-i18n-html"),
      ariaKey: read("data-i18n-aria-label"),
      ariaValue: read("aria-label"),
      inner
    });
  }
  return found;
}

const decode = value => value.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, entity => ENTITIES[entity]);
const collapse = value => value.replace(/\s+/g, " ").trim();
const asText = value => collapse(decode(value.replace(/<[^>]+>/g, "")));
// innerHTML written from a dictionary and the same markup typed in a page differ only in quoting and entities.
const asMarkup = value => collapse(decode(value)).replace(/'/g, '"');

const problems = [];
const { shared, pages } = loadDictionaries();
const sharedUsed = new Set();

for (const [page, file] of Object.entries(PAGES)) {
  const html = readFileSync(join(root, file), "utf8");
  const copy = { en: { ...shared.en, ...pages[page].en }, fr: { ...shared.fr, ...pages[page].fr } };
  const used = new Set(["meta.title", "meta.description"]);

  // i18n.js picks the dictionary from this attribute, not from the file name.
  const declaredPage = html.match(/<body[^>]*\bdata-page="([^"]*)"/)?.[1];
  if (declaredPage !== page) problems.push(`${file}: data-page is "${declaredPage}", expected "${page}"`);

  for (const key of Object.keys(pages[page].en)) if (!(key in pages[page].fr)) problems.push(`${page}: "${key}" has no French text`);
  for (const key of Object.keys(pages[page].fr)) if (!(key in pages[page].en)) problems.push(`${page}: "${key}" has no English text`);

  for (const element of elementsWithKeys(html)) {
    for (const key of [element.text, element.html, element.ariaKey]) {
      if (!key) continue;
      used.add(key);
      if (key in shared.en) sharedUsed.add(key);
      for (const language of ["en", "fr"]) {
        if (copy[language][key] === undefined) problems.push(`${file}: "${key}" is missing in ${language}`);
      }
    }
    // data-i18n sets textContent, which would delete any element typed inside.
    if (element.text && /<[a-z]/i.test(element.inner ?? "")) {
      problems.push(`${file}: "${element.text}" holds markup, so it needs data-i18n-html`);
    }
    // The English typed in the page is what shows without JavaScript, so it must match the dictionary.
    if (element.text && copy.en[element.text] !== undefined && asText(element.inner ?? "") !== collapse(copy.en[element.text])) {
      problems.push(`${file}: fallback text of "${element.text}" differs from the English dictionary`);
    }
    if (element.html && copy.en[element.html] !== undefined && asMarkup(element.inner ?? "") !== asMarkup(copy.en[element.html])) {
      problems.push(`${file}: fallback markup of "${element.html}" differs from the English dictionary`);
    }
    if (element.ariaKey && copy.en[element.ariaKey] !== undefined && decode(element.ariaValue ?? "") !== copy.en[element.ariaKey]) {
      problems.push(`${file}: aria-label of "${element.ariaKey}" differs from the English dictionary`);
    }
  }

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (title !== undefined && decode(title) !== copy.en["meta.title"]) problems.push(`${file}: <title> differs from "meta.title"`);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (description !== undefined && decode(description) !== copy.en["meta.description"]) problems.push(`${file}: meta description differs from "meta.description"`);

  for (const key of Object.keys(pages[page].en)) if (!used.has(key)) problems.push(`${page}: "${key}" is never used in ${file}`);

  // A screenshot comes as an English and a French image of the same screen, each named for its language.
  const shots = { en: [], fr: [] };
  for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
    const language = tag.match(/\bclass="[^"]*\bshot-(en|fr)\b/)?.[1];
    const source = tag.match(/\bsrc="([^"]*)"/)?.[1] ?? "";
    if (!language) continue;
    shots[language].push(source);
    if (!source.includes(`-${language}-`)) problems.push(`${file}: the ${language} image "${source}" is not a "-${language}-" file`);
  }
  const inFrench = source => source.replace("-en-", "-fr-");
  if (shots.en.map(inFrench).join() !== shots.fr.join()) problems.push(`${file}: the English and French screenshots do not pair up`);

  for (const [, reference] of html.matchAll(/\b(?:src|href)="([^"#?:]+\.[a-z0-9]+)(?:[?#][^"]*)?"/gi)) {
    if (!existsSync(join(root, reference))) problems.push(`${file}: "${reference}" does not exist`);
  }
}

for (const key of Object.keys(shared.en)) if (!sharedUsed.has(key)) problems.push(`shared: "${key}" is never used in any page`);
for (const key of Object.keys(shared.en)) if (!(key in shared.fr)) problems.push(`shared: "${key}" has no French text`);
for (const key of Object.keys(shared.fr)) if (!(key in shared.en)) problems.push(`shared: "${key}" has no English text`);

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log("Pages and dictionaries agree.");
