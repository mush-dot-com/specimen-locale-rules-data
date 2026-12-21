import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  parseLocaleRulesTsv,
  parseLocaleRulesTsvStrict,
  type LocaleRuleRow,
} from "../src/index.js";

const MODULE_DIR = dirname(fileURLToPath(import.meta.url));
// Works from both dist-node/src-node/index.js and dist-tests/src-node/index.js
const DEFAULT_DATA_DIR = resolve(MODULE_DIR, "..", "..", "data");

export function getLocaleRulesDataDir(): string {
  return DEFAULT_DATA_DIR;
}

export function getLocaleRulesTsvPath(): string {
  return join(DEFAULT_DATA_DIR, "locale-rules-addon.tsv");
}

export function getRuleIdsTsvPath(): string {
  return join(DEFAULT_DATA_DIR, "rule-ids.tsv");
}

export function readLocaleRulesTsv(): string {
  return readFileSync(getLocaleRulesTsvPath(), "utf8");
}

export function readRuleIdMappingTsv(): string {
  return readFileSync(getRuleIdsTsvPath(), "utf8");
}

export function loadLocaleRuleRows(): readonly LocaleRuleRow[] {
  return parseLocaleRulesTsv(readLocaleRulesTsv());
}

export function loadLocaleRuleRowsStrict(): readonly LocaleRuleRow[] {
  return parseLocaleRulesTsvStrict(readLocaleRulesTsv());
}
