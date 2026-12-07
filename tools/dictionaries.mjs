// Reads the English and French words of the site from i18n.js.

import { readFileSync } from "node:fs";
import vm from "node:vm";

export function loadDictionaries(file) {
  const module = { exports: {} };
  vm.runInNewContext(readFileSync(file, "utf8"), { module });
  const { shared, pages } = module.exports;
  if (!shared || !pages) throw new Error("i18n.js: cannot find the dictionaries");
  return { shared, pages };
}
