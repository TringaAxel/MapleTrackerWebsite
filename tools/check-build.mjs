#!/usr/bin/env node
// Builds the site into a temporary folder and checks what search engines and assistants will read: every page exists
// in both languages with its own words, names its other language, describes itself, and links only files that exist.
// Run from the repository root: node tools/check-build.mjs

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadDictionaries } from "./dictionaries.mjs";
import { LANGUAGES, PAGES, SITE } from "./build-site.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = mkdtempSync(join(tmpdir(), "maple-site-"));
const problems = [];
const decode = value => value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const address = (language, file) => `${SITE}/${LANGUAGES[language].folder}${file === "index.html" ? "" : file}`;

try {
  execFileSync(process.execPath, [join(root, "tools/build-site.mjs"), out], { cwd: root, stdio: ["ignore", "ignore", "inherit"] });
  const { shared, pages } = loadDictionaries(join(root, "i18n.js"));
  const sitemap = readFileSync(join(out, "sitemap.xml"), "utf8");

  for (const [page, file] of Object.entries(PAGES)) {
    for (const language of Object.keys(LANGUAGES)) {
      const where = `${LANGUAGES[language].folder}${file}`;
      const folder = join(out, LANGUAGES[language].folder);
      if (!existsSync(join(folder, file))) { problems.push(`${where}: not built`); continue; }
      const html = readFileSync(join(folder, file), "utf8");
      const copy = { ...shared[language], ...pages[page][language] };
      const other = language === "en" ? "fr" : "en";
      const url = address(language, file);

      if (!html.includes(`<html lang="${language}"`)) problems.push(`${where}: <html> is not in "${language}"`);
      if (decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "") !== copy["meta.title"]) problems.push(`${where}: wrong <title>`);
      if (decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "") !== copy["meta.description"]) problems.push(`${where}: wrong description`);
      // The lengths search engines show in full, and that their site audits ask for.
      const titleLength = [...copy["meta.title"]].length;
      const descriptionLength = [...copy["meta.description"]].length;
      if (titleLength < 30 || titleLength > 60) problems.push(`${where}: the title has ${titleLength} characters, outside 30 to 60`);
      if (descriptionLength < 70 || descriptionLength > 160) problems.push(`${where}: the description has ${descriptionLength} characters, outside 70 to 160`);

      const canonical = [...html.matchAll(/<link rel="canonical" href="([^"]*)">/g)].map(([, href]) => href);
      if (canonical.length !== 1 || canonical[0] !== url) problems.push(`${where}: canonical is ${JSON.stringify(canonical)}, expected ${url}`);
      for (const [code, target] of [["en", "en"], ["fr", "fr"], ["x-default", "en"]]) {
        if (!html.includes(`<link rel="alternate" hreflang="${code}" href="${address(target, file)}">`)) problems.push(`${where}: no alternate link for "${code}"`);
      }
      if (!html.includes(`<meta property="og:url" content="${url}">`)) problems.push(`${where}: og:url is not the page's address`);
      if (!sitemap.includes(`<loc>${url}</loc>`)) problems.push(`sitemap.xml: ${url} is missing`);

      if (/data-i18n/.test(html)) problems.push(`${where}: a key was left in the page`);
      if (new RegExp(`class="shot-${other}"`).test(html)) problems.push(`${where}: holds a screenshot of the other language`);
      if ((html.match(/<h1\b/g) ?? []).length !== 1) problems.push(`${where}: a page needs exactly one <h1>`);
      for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]/.test(tag)) problems.push(`${where}: an image has no alt text`);

      // Words that only this language has must be in the page as text, without a script.
      const sample = page === "home" ? copy["hero.lead"] : copy["legal.updated"];
      if (!decode(html).includes(sample)) problems.push(`${where}: its own words are not in the HTML`);

      const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => json);
      if (data.length !== 1) problems.push(`${where}: expected one block of structured data`);
      for (const json of data) {
        try {
          const types = JSON.parse(json)["@graph"].map(node => node["@type"]);
          const wanted = page === "home" ? ["WebSite", "Person", "WebPage", "MobileApplication", "FAQPage"] : ["WebSite", "Person", "WebPage"];
          if (wanted.join() !== types.join()) problems.push(`${where}: structured data holds ${types.join(", ")}`);
          if (page === "home") {
            const faq = JSON.parse(json)["@graph"].find(node => node["@type"] === "FAQPage").mainEntity;
            const shown = (html.match(/<details\b/g) ?? []).length;
            if (faq.length !== shown) problems.push(`${where}: ${shown} questions on the page, ${faq.length} in the structured data`);
            // What the markup says must also be readable on the page.
            const visible = decode(html.replace(/<script[\s\S]*?<\/script>/g, ""));
            const app = JSON.parse(json)["@graph"].find(node => node["@type"] === "MobileApplication");
            for (const text of [app.description, ...app.softwareRequirements, ...faq.flatMap(entry => [entry.name, entry.acceptedAnswer.text])]) {
              if (!visible.includes(text)) problems.push(`${where}: the structured data says "${text.slice(0, 50)}…", which the page does not show`);
            }
          }
        } catch (error) {
          problems.push(`${where}: structured data does not parse (${error.message})`);
        }
      }

      for (const [, reference] of html.matchAll(/\b(?:src|href)="([^"#?:]*)(?:[?#][^"]*)?"/g)) {
        if (!reference || reference.startsWith("/")) continue;
        const target = join(folder, reference.endsWith("/") ? `${reference}index.html` : reference);
        if (!existsSync(target)) problems.push(`${where}: "${reference}" does not exist in the built site`);
      }
    }
  }

  if (!readFileSync(join(out, "robots.txt"), "utf8").includes(`Sitemap: ${SITE}/sitemap.xml`)) problems.push("robots.txt: does not name the sitemap");
  for (const language of Object.keys(LANGUAGES)) {
    const text = readFileSync(join(out, LANGUAGES[language].folder, "llms.txt"), "utf8");
    if (!text.startsWith("# Maple Tracker\n") || !text.includes(pages.home[language]["faq.whatQuestion"])) problems.push(`${LANGUAGES[language].folder}llms.txt: incomplete`);
  }
  const key = readFileSync(join(out, "indexnow-key.txt"), "utf8").trim();
  if (!/^[0-9a-f]{32}$/.test(key)) problems.push("indexnow-key.txt: not a 32-character key");
  for (const file of ["404.html", "og-en.jpg", "og-fr.jpg"]) if (!existsSync(join(out, file))) problems.push(`${file}: not built`);
} finally {
  rmSync(out, { recursive: true, force: true });
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log("The built site is complete in English and French.");
