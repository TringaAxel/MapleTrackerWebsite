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
import { ARTICLES, LANGUAGES, PAGES, SITE, articleSlug } from "./build-site.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = mkdtempSync(join(tmpdir(), "maple-site-"));
const problems = [];
const decode = value => value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
const normalize = value => value.replace(/\s+/g, " ").trim();
const visibleText = value => normalize(decode(value.replace(/<[^>]+>/g, "")));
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
        if (!existsSync(target) && !existsSync(`${target}.html`)) problems.push(`${where}: "${reference}" does not exist in the built site`);
      }
    }
  }

  const missingSlugs = ["record-trips-outside-canada-citizenship", "examen-citoyennete-canadienne-pratique", "best-apps-track-days-canada-citizenship"];
  const noteMarkers = /DRAFT|BROUILLON|\[CONFIRM\]|Notes for Axel|Notes pour Axel|à ne pas publier|planned page|page prévue/i;
  for (const article of ARTICLES) for (const language of Object.keys(article.languages)) {
    const meta = article.languages[language];
    const prefix = LANGUAGES[language].folder;
    const slug = articleSlug(article, language);
    const where = prefix + slug + ".html";
    const folder = join(out, prefix);
    const file = join(folder, slug + ".html");
    if (!existsSync(file)) { problems.push(where + ": not built"); continue; }
    const html = readFileSync(file, "utf8");
    const url = SITE + "/" + prefix + slug;
    const available = Object.keys(article.languages);
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(([, code, href]) => [code, href]);
    const expectedAlternates = available.map(code => [code, SITE + "/" + LANGUAGES[code].folder + articleSlug(article, code)]);
    if (available.includes("en") && available.includes("fr")) expectedAlternates.push(["x-default", SITE + "/" + articleSlug(article, "en")]);
    if (JSON.stringify(alternates) !== JSON.stringify(expectedAlternates)) problems.push(where + ": wrong hreflang alternates " + JSON.stringify(alternates));
    if (!html.includes('<html lang="' + language + '"')) problems.push(where + ": wrong document language");
    if (decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "") !== meta.title) problems.push(where + ": wrong title");
    if (decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "") !== meta.description) problems.push(where + ": wrong description");
    if ([...meta.title].length > 65) problems.push(where + ": title exceeds 65 characters");
    if ([...meta.description].length > 180) problems.push(where + ": description exceeds 180 characters");
    if ([...html.matchAll(/<link rel="canonical" href="([^"]*)">/g)].map(([, href]) => href).join() !== url) problems.push(where + ": canonical is not self-referencing");
    if (!html.includes('<meta property="og:url" content="' + url + '">')) problems.push(where + ": wrong og:url");
    for (const [tag, expected] of [["og:title", meta.title], ["twitter:title", meta.title]]) {
      const actual = decode(html.match(new RegExp('<meta (?:property|name)="' + tag + '" content="([^"]*)"'))?.[1] ?? "");
      if (actual !== expected) problems.push(where + ": wrong " + tag);
    }
    for (const [tag, expected] of [["og:description", meta.description], ["twitter:description", meta.description]]) {
      const actual = decode(html.match(new RegExp('<meta (?:property|name)="' + tag + '" content="([^"]*)"'))?.[1] ?? "");
      if (actual !== expected) problems.push(where + ": wrong " + tag);
    }
    if ((html.match(/<h1\b/g) ?? []).length !== 1) problems.push(where + ": expected exactly one h1");
    if (/\bdata-page=/.test(html)) problems.push(where + ": article must not carry the template data-page");
    if (!html.includes(`<body class="legal-page article-page" data-track-page="${article.trackPage}">`)) problems.push(where + ": data-track-page is not " + article.trackPage);
    if (available.length > 1 && !/const page = document\.documentElement\.lang/.test(html)) problems.push(where + ": missing language redirect script for its counterpart");
    if (available.length === 1 && (alternates.some(([code]) => code === "en" || code === "x-default") || (language === "fr" && alternates.some(([, href]) => href === SITE + "/" + slug)))) problems.push(where + ": points to a nonexistent English article");
    if ((html.match(/<script type="application\/ld\+json">/g) ?? []).length !== 1) problems.push(where + ": expected one JSON-LD block");
    try {
      const json = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "null");
      const graph = json["@graph"];
      if (graph.map(node => node["@type"]).join() !== "WebSite,Person,WebPage,FAQPage") problems.push(where + ": JSON-LD has unexpected nodes");
      const pageNode = graph.find(node => node["@type"] === "WebPage");
      if (pageNode.name !== meta.title || pageNode.description !== meta.description || pageNode.inLanguage !== LANGUAGES[language].tag || pageNode["@id"] !== url + "#page") problems.push(where + ": JSON-LD WebPage metadata differs");
      const faq = graph.find(node => node["@type"] === "FAQPage");
      if (faq["@id"] !== url + "#faq" || faq.inLanguage !== LANGUAGES[language].tag) problems.push(where + ": JSON-LD FAQPage metadata differs");
      const section = html.match(/<section\b[^>]*\bdata-faq(?:="[^"]*")?[^>]*>([\s\S]*?)<\/section>/i)?.[1] ?? "";
      const shown = [...section.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(([, question, answer]) => [visibleText(question), visibleText(answer)]);
      const encoded = faq.mainEntity.map(item => [normalize(item.name), normalize(item.acceptedAnswer.text)]);
      if (JSON.stringify(encoded) !== JSON.stringify(shown)) problems.push(where + ": JSON-LD FAQ differs from the visible FAQ");
      const expectedCount = article.slug === "calcul-presence-effective-citoyennete" ? 4 : 3;
      if (shown.length !== expectedCount) problems.push(where + ": expected " + expectedCount + " visible FAQ questions, got " + shown.length);
    } catch (error) {
      problems.push(where + ": structured data does not parse (" + error.message + ")");
    }
    if (noteMarkers.test(html)) problems.push(where + ": a draft or editorial note leaked into the page");
    const liveHtml = html.replace(/<!--[\s\S]*?-->/g, "");
    for (const slug of missingSlugs) if (new RegExp(slug, "i").test(liveHtml)) problems.push(where + ": live markup points to missing page " + slug);
    for (const [, reference] of liveHtml.matchAll(/\b(?:src|href)="([^"#?:]*)(?:[?#][^"]*)?"/g)) {
      if (!reference || reference.startsWith("/")) continue;
      const target = join(folder, reference.endsWith("/") ? reference + "index.html" : reference);
      if (!existsSync(target) && !existsSync(target + ".html")) problems.push(where + ': "' + reference + '" does not exist in the built site');
    }
    if (!sitemap.includes("<loc>" + url + "</loc>")) problems.push("sitemap.xml: " + url + " is missing");
    for (const [code, href] of expectedAlternates) if (!sitemap.includes('hreflang="' + code + '" href="' + href + '"')) problems.push("sitemap.xml: " + where + " has no " + code + " alternate");
    const sitemapEntry = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => entry).find(entry => entry.includes("<loc>" + url + "</loc>"));
    const sitemapAlternates = [...(sitemapEntry ?? "").matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\/>/g)].map(([, code, href]) => [code, href]);
    if (JSON.stringify(sitemapAlternates) !== JSON.stringify(expectedAlternates)) problems.push("sitemap.xml: wrong alternates for " + where);
    // The language switch and the redirect lead to the same article in the other language, whose address can differ.
    const other = available.find(code => code !== language);
    if (other) {
      const otherSlug = articleSlug(article, other);
      const there = (language === "en" ? "fr/" : "../") + otherSlug;
      if (!html.includes('<a id="lang-' + language + '" href="' + slug + '"') || !html.includes('<a id="lang-' + other + '" href="' + there + '"')) problems.push(where + ": language switch does not link " + slug + " and " + there);
      const named = html.match(/const file = ("[^"]*"|location\.pathname\.slice\(cut\));/)?.[1];
      const expected = otherSlug === slug ? "location.pathname.slice(cut)" : JSON.stringify(otherSlug);
      if (named !== expected) problems.push(where + ": the language redirect leads to " + named + ", expected " + expected);
    } else {
      if (!html.includes('<a id="lang-' + language + '" href="' + slug + '"') || !html.includes('href="../"')) problems.push(where + ": language switch should stay on the page or return to the other home page");
      if (/const page = document\.documentElement\.lang/.test(html)) problems.push(where + ": must not include the language redirect script");
      if (html.includes('property="og:locale:alternate"')) problems.push(where + ": must not advertise an alternate locale");
    }
  }
  for (const [language, expected] of [["en", "Maple Tracker vs MapleTrackDays"], ["fr", "Comparaison avec MapleTrackDays"]]) {
    const html = readFileSync(join(out, language === "en" ? "" : "fr", "index.html"), "utf8");
    if (!html.includes(expected)) problems.push(language + ": comparison footer link is missing");
  }
  for (const [language, expected] of [["en", '<a href="how-to-count-1095-days-citizenship">How to count your 1,095 days</a>'], ["fr", '<a href="calcul-presence-effective-citoyennete">Calculer ses 1 095 jours de présence effective</a>']]) {
    for (const file of Object.values(PAGES)) {
      const html = readFileSync(join(out, language === "en" ? "" : "fr", file), "utf8");
      if (!html.includes(expected)) problems.push((language === "en" ? "" : "fr/") + file + ": presence guide footer link is missing or leads to the other language");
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
