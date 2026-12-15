#!/usr/bin/env node
// Builds the site that is published, in _site/: each page once in English at the root and once in French under /fr/,
// with the words of i18n.js written into the HTML, so search engines and assistants read both languages without
// running a script. Also writes what they look for: canonical and alternate links, sharing tags, structured data,
// sitemap.xml, robots.txt and llms.txt.
// Run from the repository root: node tools/build-site.mjs [output folder]

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadDictionaries } from "./dictionaries.mjs";
import { ARTICLES, articleSlug } from "./articles.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = process.argv[2] ? resolve(process.argv[2]) : join(root, "_site");

export const SITE = "https://mapletracker.ca";
export const PAGES = { home: "index.html", privacy: "privacy-policy.html", terms: "terms-of-service.html" };
export { ARTICLES, articleSlug };
export const LANGUAGES = { en: { folder: "", locale: "en_CA", tag: "en-CA" }, fr: { folder: "fr/", locale: "fr_CA", tag: "fr-CA" } };
const COPIED = ["styles.css", "site.js", "analytics.js", "motion.js", "favicon.png", "app-icon.png", "app-icon-128.png",
  "apple-touch-icon.png", "og-en.jpg", "og-fr.jpg", "404.html", "indexnow-key.txt", "fonts", "screens"];
// The languages of the app, as the "14 languages" of the home page lists them.
const APP_LANGUAGES = ["en", "fr", "es", "pt", "de", "it", "el", "ru", "uk", "ar", "pa", "zh-Hans", "ja", "ko"];
const DEVELOPER = "Axel Tringa";
const LABELS = {
  en: { get: "Get the app", how: "How the count works", faq: "Questions and answers", pages: "Pages", home: "Home",
    other: "Version française", iphone: "App Store (iPhone)", android: "Google Play (Android)", colon: ": " },
  fr: { get: "Obtenir l’application", how: "Comment fonctionne le calcul", faq: "Questions et réponses", pages: "Pages", home: "Accueil",
    other: "English version", iphone: "App Store (iPhone)", android: "Google Play (Android)", colon: " : " }
};

const { shared, pages } = loadDictionaries(join(root, "i18n.js"));
const escapeText = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttribute = value => escapeText(value).replace(/"/g, "&quot;");
// Plain text of some words, keeping the non-breaking spaces French puts inside numbers.
const plain = value => value.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/[ \t\r\n]+/g, " ").trim();
const address = (language, file) => `${SITE}/${LANGUAGES[language].folder}${file === "index.html" ? "" : file}`;
const articleAddress = (article, language) => `${SITE}/${LANGUAGES[language].folder}${articleSlug(article, language)}`;

// Where a page in this language links an article named by any of its slugs: its version in this language, or else
// the only version it has, in the other language's folder.
function articleHref(path, language) {
  for (const article of ARTICLES) for (const code of Object.keys(article.languages)) {
    if (articleSlug(article, code) !== path) continue;
    if (article.languages[language]) return articleSlug(article, language);
    return `${language === "en" ? "fr/" : "../"}${path}`;
  }
  return null;
}

// The end of the element whose content starts at contentStart, as in tools/check-site.mjs.
function contentEnd(html, tagName, contentStart) {
  const tag = new RegExp(`<(/?)${tagName}\\b[^>]*>`, "gi");
  tag.lastIndex = contentStart;
  let depth = 1;
  for (let match; (match = tag.exec(html)); ) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return match.index;
  }
  throw new Error(`<${tagName}> is never closed`);
}

// Writes the words of one language into every element that names a key, and removes the keys.
function translate(html, copy, file) {
  const edits = [];
  const openTag = /<([a-z0-9]+)\b([^>]*\bdata-i18n[^>]*)>/gi;
  for (let match; (match = openTag.exec(html)); ) {
    const [, tagName, attributes] = match;
    const read = name => attributes.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
    const keys = { text: read("data-i18n"), html: read("data-i18n-html"), aria: read("data-i18n-aria-label") };
    for (const key of Object.values(keys)) if (key && copy[key] === undefined) throw new Error(`${file}: no words for "${key}"`);

    let kept = attributes.replace(/\sdata-i18n(?:-html|-aria-label)?="[^"]*"/g, "");
    if (keys.aria) kept = kept.replace(/\saria-label="[^"]*"/, ` aria-label="${escapeAttribute(copy[keys.aria])}"`);
    let end = openTag.lastIndex;
    let inner = "";
    if (keys.text || keys.html) {
      end = contentEnd(html, tagName, openTag.lastIndex);
      inner = keys.text ? escapeText(copy[keys.text]) : copy[keys.html];
    }
    edits.push({ start: match.index, end, text: `<${tagName}${kept}>${inner}` });
  }
  for (let index = edits.length - 1; index >= 0; index--) {
    const { start, end, text } = edits[index];
    if (index + 1 < edits.length && end > edits[index + 1].start) throw new Error(`${file}: a translated element holds another one`);
    html = html.slice(0, start) + text + html.slice(end);
  }
  return html;
}

// The questions of the page, in its order, with their answers as plain text.
function questions(source, copy) {
  return [...source.matchAll(/data-i18n="(faq\.[A-Za-z]+)Question"/g)].map(([, key]) => ({
    question: plain(copy[`${key}Question`]),
    answer: plain(copy[`${key}Answer`])
  }));
}

function stores(source) {
  return {
    apple: source.match(/href="(https:\/\/apps\.apple\.com\/[^"]+)"/)?.[1],
    google: source.match(/href="(https:\/\/play\.google\.com\/[^"]+)"/)?.[1]
  };
}

function structuredData(page, language, source, copy) {
  const url = address(language, PAGES[page]);
  const tag = LANGUAGES[language].tag;
  const website = { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Maple Tracker", inLanguage: ["en-CA", "fr-CA"], publisher: { "@id": `${SITE}/#developer` } };
  const developer = { "@type": "Person", "@id": `${SITE}/#developer`, name: DEVELOPER, url: `${SITE}/` };
  const webPage = { "@type": "WebPage", "@id": `${url}#page`, url, name: copy["meta.title"], description: copy["meta.description"], inLanguage: tag, isPartOf: { "@id": `${SITE}/#website` } };
  const graph = [website, developer, webPage];
  if (page === "home") {
    const { apple, google } = stores(source);
    const screenshots = [...source.matchAll(new RegExp(`<img class="shot-${language}" src="([^"]+)"`, "g"))].map(([, file]) => `${SITE}/${file}`);
    webPage.about = { "@id": `${SITE}/#app` };
    graph.push({
      "@type": "MobileApplication",
      "@id": `${SITE}/#app`,
      name: "Maple Tracker",
      url,
      // Search engines ask that what the markup says can also be read on the page: this is the first answer of its FAQ.
      description: plain(copy["faq.whatAnswer"]),
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "iOS, Android",
      softwareRequirements: [copy["download.iosReq"], copy["download.androidReq"]],
      // Free on both stores, as the page's FAQ says.
      offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
      installUrl: [apple, google],
      sameAs: [apple, google],
      image: `${SITE}/app-icon.png`,
      screenshot: [...new Set(screenshots)],
      inLanguage: APP_LANGUAGES,
      author: { "@id": `${SITE}/#developer` }
    });
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: tag,
      mainEntity: questions(source, copy).map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } }))
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function articleQuestions(body) {
  const section = body.match(/<section\b[^>]*\bdata-faq(?:="[^"]*")?[^>]*>([\s\S]*?)<\/section>/i)?.[1];
  if (!section) throw new Error("Article has no marked FAQ section");
  return [...section.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(([, question, answer]) => ({
    question: plain(question).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"),
    answer: plain(answer).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  }));
}

function articleStructuredData(article, language, meta, body) {
  const url = articleAddress(article, language);
  const tag = LANGUAGES[language].tag;
  const website = { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Maple Tracker", inLanguage: ["en-CA", "fr-CA"], publisher: { "@id": `${SITE}/#developer` } };
  const developer = { "@type": "Person", "@id": `${SITE}/#developer`, name: DEVELOPER, url: `${SITE}/` };
  const webPage = { "@type": "WebPage", "@id": `${url}#page`, url, name: meta.title, description: meta.description, inLanguage: tag, isPartOf: { "@id": `${SITE}/#website` } };
  const faq = { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: tag,
    mainEntity: articleQuestions(body).map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [website, developer, webPage, faq] }).replace(/</g, "\\u003c");
}

// What a search engine, a link preview and an assistant read about the page, before its words.
function headTags(page, language, source, copy) {
  const file = PAGES[page];
  const url = address(language, file);
  const other = language === "en" ? "fr" : "en";
  const title = escapeAttribute(copy["meta.title"]);
  const description = escapeAttribute(copy["meta.description"]);
  const image = `${SITE}/og-${language}.jpg`;
  return [
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="en" href="${address("en", file)}">`,
    `<link rel="alternate" hreflang="fr" href="${address("fr", file)}">`,
    `<link rel="alternate" hreflang="x-default" href="${address("en", file)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Maple Tracker">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LANGUAGES[language].locale}">`,
    `<meta property="og:locale:alternate" content="${LANGUAGES[other].locale}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${title}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<script type="application/ld+json">${structuredData(page, language, source, copy)}</script>`
  ].map(line => `  ${line}\n`).join("");
}

function articleHeadTags(article, language, meta, body) {
  const url = articleAddress(article, language);
  const available = Object.keys(article.languages);
  const title = escapeAttribute(meta.title);
  const description = escapeAttribute(meta.description);
  const image = `${SITE}/og-${language}.jpg`;
  const alternates = available.map(code => `    <link rel="alternate" hreflang="${code}" href="${articleAddress(article, code)}">`);
  if (available.includes("en") && available.includes("fr")) alternates.push(`    <link rel="alternate" hreflang="x-default" href="${articleAddress(article, "en")}">`);
  const other = available.find(code => code !== language);
  return [
    `<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Maple Tracker">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${LANGUAGES[language].locale}">`,
    ...(other ? [`<meta property="og:locale:alternate" content="${LANGUAGES[other].locale}">`] : []),
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${title}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${image}">`,
    `<script type="application/ld+json">${articleStructuredData(article, language, meta, body)}</script>`
  ].map(line => `  ${line}\n`).join("");
}

// Runs before the page shows. A link with ?lang= always wins, as the apps and the stores link that way. Without it,
// an English page sends a visitor to the French page when they chose French here before or, with no choice yet,
// when their browser prefers French. A French page is only left on request. The other language has the same file
// name in its own folder, unless the page names its counterpart: an article whose address differs by language.
const languageScript = (counterpart = null) => `  <script>
    (() => {
      const page = document.documentElement.lang;
      const asked = (new URLSearchParams(location.search).get("lang") || "").slice(0, 2).toLowerCase();
      let saved = "";
      try { saved = localStorage.getItem("maple-tracker-language") || ""; } catch (_) {}
      const browser = (navigator.languages?.[0] || navigator.language || "").slice(0, 2).toLowerCase();
      const wanted = asked === "fr" || asked === "en" ? asked : page === "fr" || (saved || browser) === "fr" ? "fr" : "en";
      const cut = location.pathname.lastIndexOf("/") + 1;
      const folder = location.pathname.slice(0, cut);
      const file = ${counterpart ? JSON.stringify(counterpart) : "location.pathname.slice(cut)"};
      if (wanted !== page) {
        document.documentElement.dataset.leaving = "";
        location.replace((wanted === "fr" ? folder + "fr/" : folder.replace(/fr\\/$/, "")) + file + location.hash);
      } else if (asked) {
        history.replaceState(null, "", location.pathname + location.hash);
      }
    })();
  </script>
`;

function buildPage(page, language) {
  const file = PAGES[page];
  const source = readFileSync(join(root, file), "utf8");
  const copy = { ...shared[language], ...pages[page][language] };
  const other = language === "en" ? "fr" : "en";
  const replaceOnce = (html, pattern, replacement) => {
    if (!pattern.test(html)) throw new Error(`${file}: cannot find ${pattern}`);
    return html.replace(pattern, replacement);
  };

  let html = translate(source, copy, file);
  html = replaceOnce(html, /<html lang="en" data-lang="en">/, `<html lang="${language}" data-lang="${language}">`);
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(copy["meta.title"])}</title>`);
  html = replaceOnce(html, /  <meta name="description" content="[^"]*">\n/, `  <meta name="description" content="${escapeAttribute(copy["meta.description"])}">\n${headTags(page, language, source, copy)}`);
  html = replaceOnce(html, /  <link rel="stylesheet" href="styles\.css">\n/, `${languageScript()}  <link rel="stylesheet" href="styles.css">\n`);

  // A screenshot comes in both languages in the source; a built page keeps its own.
  html = html.replace(new RegExp(`^[ \\t]*<img class="shot-${other}"[^>]*>\\n`, "gm"), "");

  // French pages live one folder down, and the home page is linked by its folder, as its canonical address is.
  const up = language === "en" ? "" : "../";
  html = html.replace(/^[ \t]*<a\b[^>]*\bdata-only-lang="([^"]+)"[^>]*>[\s\S]*?<\/a>\r?\n/gm, (whole, only) => language === only ? whole.replace(/\sdata-only-lang="[^"]+"/, "") : "");
  const pageFiles = new Set(Object.values(PAGES));
  html = html.replace(/\b(src|href)="([^"]*)"/g, (whole, attribute, target) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(target)) return whole;
    const [path, hash = ""] = target.split(/(?=#)/);
    if (pageFiles.has(path)) return `${attribute}="${path === "index.html" ? "./" : path}${hash}"`;
    const article = articleHref(path, language);
    if (article) return `${attribute}="${article}${hash}"`;
    return `${attribute}="${up}${target}"`;
  });

  // The language switch links the same page in the other language.
  const here = file === "index.html" ? "./" : file;
  const there = { en: `${language === "en" ? "" : "../"}${file === "index.html" ? "" : file}` || "./", fr: `${language === "fr" ? "" : "fr/"}${file === "index.html" ? "" : file}` || "./" };
  let switches = 0;
  html = html.replace(/<a id="lang-(en|fr)" data-language="\1"/g, (whole, target) => {
    switches++;
    const href = target === language ? here : there[target];
    return `<a id="lang-${target}" href="${href}" hreflang="${target}" lang="${target}"${target === language ? ' aria-current="true"' : ""} data-language="${target}"`;
  });
  if (switches !== 2) throw new Error(`${file}: expected the two language links`);
  if (/data-i18n/.test(html)) throw new Error(`${file}: a key was left in the built page`);

  const folder = join(out, LANGUAGES[language].folder);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, file), html);
}

function buildArticle(article, language) {
  const meta = article.languages[language];
  if (!meta) return;
  const template = readFileSync(join(root, PAGES.privacy), "utf8");
  const body = readFileSync(join(root, meta.source), "utf8").trim();
  // An article brings its own bands, from its opening to its closing: the template gives it the header and the footer.
  if ((body.match(/<h1\b/gi) ?? []).length !== 1) throw new Error(`${meta.source}: article body needs one h1`);
  const copy = { ...shared[language], ...pages.privacy[language] };
  const replaceOnce = (html, pattern, replacement) => {
    if (!pattern.test(html)) throw new Error(`${meta.source}: cannot find ${pattern}`);
    return html.replace(pattern, replacement);
  };

  let html = translate(template, copy, PAGES.privacy);
  html = replaceOnce(html, /<html lang="en" data-lang="en">/, `<html lang="${language}" data-lang="${language}">`);
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  html = replaceOnce(html, /  <meta name="description" content="[^"]*">\n/, `  <meta name="description" content="${escapeAttribute(meta.description)}">\n${articleHeadTags(article, language, meta, body)}`);
  const other = Object.keys(article.languages).find(code => code !== language);
  const slug = articleSlug(article, language);
  const counterpart = other && articleSlug(article, other) !== slug ? articleSlug(article, other) : null;
  html = replaceOnce(html, /  <link rel="stylesheet" href="styles\.css">\n/, `${other ? languageScript(counterpart) : ""}  <link rel="stylesheet" href="styles.css">\n`);
  html = replaceOnce(html, /<body class="legal-page" data-page="privacy" data-track-page="Website Privacy Policy">/, `<body class="legal-page article-page" data-track-page="${escapeAttribute(article.trackPage)}">`);
  html = replaceOnce(html, /<main id="main">[\s\S]*?<\/main>/, () => `<main id="main">\n${body}\n  </main>`);

  html = html.replace(/^[ \t]*<a\b[^>]*\bdata-only-lang="([^"]+)"[^>]*>[\s\S]*?<\/a>\r?\n/gm, (whole, only) => language === only ? whole.replace(/\sdata-only-lang="[^"]+"/, "") : "");
  const up = language === "en" ? "" : "../";
  const pageFiles = new Set(Object.values(PAGES));
  html = html.replace(/\b(src|href)="([^"]*)"/g, (whole, attribute, target) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(target)) return whole;
    const [path, hash = ""] = target.split(/(?=#)/);
    if (pageFiles.has(path)) return `${attribute}="${path === "index.html" ? "./" : path}${hash}"`;
    const linked = articleHref(path, language);
    if (linked) return `${attribute}="${linked}${hash}"`;
    return `${attribute}="${up}${target}"`;
  });

  // The language switch links the same article in the other language, or the other home page when there is none.
  const here = slug;
  const there = other ? `${language === "en" ? "fr/" : "../"}${articleSlug(article, other)}` : "../";
  let switches = 0;
  html = html.replace(/<a id="lang-(en|fr)" data-language="\1"/g, (whole, target) => {
    switches++;
    const href = target === language ? here : there;
    return `<a id="lang-${target}" href="${href}" hreflang="${target}" lang="${target}"${target === language ? ' aria-current="true"' : ""} data-language="${target}"`;
  });
  if (switches !== 2) throw new Error(`${meta.source}: expected the two language links`);
  if (/data-i18n|data-only-lang/.test(html)) throw new Error(`${meta.source}: a translation key or language-only marker was left in the page`);

  const folder = join(out, LANGUAGES[language].folder);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, `${slug}.html`), html);
}

// The last commit that touched the page or its words, when the build runs inside the repository.
function lastChange(file, wordsFile = "i18n.js") {
  try {
    const files = wordsFile ? [file, wordsFile] : [file];
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim() || null;
  } catch {
    return null;
  }
}

function sitemap() {
  const entries = Object.values(PAGES).flatMap(file => Object.keys(LANGUAGES).map(language => {
    const changed = lastChange(file);
    return [
      "  <url>",
      `    <loc>${address(language, file)}</loc>`,
      ...(changed ? [`    <lastmod>${changed}</lastmod>`] : []),
      `    <xhtml:link rel="alternate" hreflang="en" href="${address("en", file)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="fr" href="${address("fr", file)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${address("en", file)}"/>`,
      "  </url>"
    ].join("\n");
  }));
  for (const article of ARTICLES) for (const language of Object.keys(article.languages)) {
    const url = articleAddress(article, language);
    const changed = lastChange(article.languages[language].source, "");
    const available = Object.keys(article.languages);
    entries.push([
      "  <url>",
      `    <loc>${url}</loc>`,
      ...(changed ? [`    <lastmod>${changed}</lastmod>`] : []),
      ...available.map(code => `    <xhtml:link rel="alternate" hreflang="${code}" href="${articleAddress(article, code)}"/>`),
      ...(available.includes("en") && available.includes("fr") ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${articleAddress(article, "en")}"/>`] : []),
      "  </url>"
    ].join("\n"));
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

// A plain-text summary of the site for assistants, from the same words as the pages (llmstxt.org).
function llmsText(language) {
  const source = readFileSync(join(root, PAGES.home), "utf8");
  const copy = { ...shared[language], ...pages.home[language] };
  const legal = { privacy: pages.privacy[language]["meta.title"], terms: pages.terms[language]["meta.title"] };
  const label = LABELS[language];
  const { apple, google } = stores(source);
  const other = language === "en" ? "fr" : "en";
  return [
    "# Maple Tracker",
    "",
    `> ${copy["meta.description"]}`,
    "",
    plain(copy["footer.disclaimer"]),
    "",
    `## ${label.get}`,
    "",
    `- [${label.iphone}](${apple})${label.colon}${copy["download.iosReq"]}`,
    `- [${label.android}](${google})${label.colon}${copy["download.androidReq"]}`,
    "",
    `## ${label.how}`,
    "",
    plain(copy["how.lead"]),
    "",
    ...["One", "Two", "Three"].map(rule => `- ${plain(copy[`how.rule${rule}Title`])}${label.colon}${plain(copy[`how.rule${rule}Body`])}`),
    "",
    plain(copy["how.note"]),
    "",
    `## ${label.faq}`,
    "",
    ...questions(source, copy).flatMap(({ question, answer }) => [`### ${question}`, "", answer, ""]),
    `## ${label.pages}`,
    "",
    `- [${label.home}](${address(language, "index.html")})`,
    `- [${plain(legal.privacy)}](${address(language, PAGES.privacy)})`,
    `- [${plain(legal.terms)}](${address(language, PAGES.terms)})`,
    ...ARTICLES.filter(article => article.languages[language]).map(article => `- [${article.languages[language].title}](${articleAddress(article, language)})`),
    `- [${label.other}](${SITE}/${LANGUAGES[other].folder}llms.txt)`,
    ""
  ].join("\n");
}

export function build() {
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const name of COPIED) {
    if (!existsSync(join(root, name))) throw new Error(`${name} is missing`);
    cpSync(join(root, name), join(out, name), { recursive: true });
  }
  for (const page of Object.keys(PAGES)) for (const language of Object.keys(LANGUAGES)) buildPage(page, language);
  for (const article of ARTICLES) for (const language of Object.keys(article.languages)) buildArticle(article, language);
  writeFileSync(join(out, "sitemap.xml"), sitemap());
  writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  for (const language of Object.keys(LANGUAGES)) writeFileSync(join(out, LANGUAGES[language].folder, "llms.txt"), llmsText(language));
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(`Built ${build()}`);
}
