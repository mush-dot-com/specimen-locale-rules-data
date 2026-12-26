import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it } from "node:test";

import {
  detectRuleCollisions,
  LOCALE_RULES_DATA_VERSION,
  LocaleRulesValidationError,
  parseLocaleRulesTsv,
  parseLocaleRulesTsvStrict,
  validateLocaleRulesTsv,
} from "../src/index.js";
import {
  loadLocaleRuleRowsStrict,
  readLocaleRulesTsv,
  readRuleIdMappingTsv,
} from "../src-node/index.js";

describe("specimen-locale-rules-data tests", () => {
  it("validates all 148 rows across 9 countries with 0 errors and zero coordinate columns", () => {
    const raw = readLocaleRulesTsv();
    const header = raw.split(/\r?\n/)[0]!;
    assert.equal(/\b(lat|lon|latitude|longitude)\b/i.test(header), false);

    const validation = validateLocaleRulesTsv(raw);
    assert.deepEqual(validation.issues, []);

    const rows = loadLocaleRuleRowsStrict();
    assert.equal(LOCALE_RULES_DATA_VERSION, "world-names-addon-v2");
    assert.equal(rows.length, 148);
    assert.equal(new Set(rows.map((r) => r.ruleId)).size, 148);

    const countries = new Set(rows.map((r) => r.countryCode));
    assert.equal(countries.size, 9);
    for (const cc of ["CA", "US", "ZA", "MY", "VN", "TH", "MX", "TW", "DZ"]) {
      assert.equal(countries.has(cc), true, `Missing country ${cc}`);
    }

    // Verify rule-ids.tsv mapping matches computed IDs exactly
    const mappingLines = readRuleIdMappingTsv().trim().split(/\r?\n/).slice(1);
    assert.equal(mappingLines.length, 148);
    rows.forEach((row, idx) => {
      assert.equal(mappingLines[idx]!.split("\t")[0], row.ruleId);
    });
  });

  it("reports exact line/column issues for broken rows, unknown policies, and duplicates", () => {
    const bad = [
      "locale\tcountry_code\tfeature_scope\twritten_form\tcandidate\tscope_policy\tsource_url\tnote",
      "en-CA\t\tprovince\tAlberta\tAB\tpostal_opt_in\thttps://example.org\tmissing cc",
      "en-US\tUS\tstate\tTexas\t\tpostal_opt_in\tnot-a-url\tempty cand & bad url",
      "en-US\tUS\tstate\tTexas\tTX\tfuture_unknown_policy\thttps://example.org\tunknown",
      "en-US\tUS\tstate\tTexas\tTX\tpostal_opt_in\thttps://example.org\tvalid",
      "en-US\tUS\tstate\tTexas\tTX\tpostal_opt_in\thttps://example.org\tdup",
    ].join("\r\n");

    const res = validateLocaleRulesTsv("\uFEFF" + bad);
    assert.ok(res.issues.some((i) => i.line === 2 && i.column === "country_code" && i.code === "empty_country_code"));
    assert.ok(res.issues.some((i) => i.line === 3 && i.column === "candidate" && i.code === "empty_candidate"));
    assert.ok(res.issues.some((i) => i.line === 3 && i.column === "source_url" && i.code === "invalid_source_url"));
    assert.ok(res.issues.some((i) => i.line === 4 && i.column === "scope_policy" && i.code === "unknown_policy"));
    assert.ok(res.issues.some((i) => i.line === 6 && i.code === "duplicate_row"));

    // Compatibility parser still falls back to typed_review without throwing
    const compat = parseLocaleRulesTsv("\uFEFF" + bad);
    assert.equal(compat[2]?.scopePolicy, "typed_review");

    // Strict parser throws LocaleRulesValidationError
    assert.throws(() => parseLocaleRulesTsvStrict("\uFEFF" + bad), LocaleRulesValidationError);
  });

  it("assigns identical ruleId set regardless of row order and handles BOM + CRLF", () => {
    const raw = readLocaleRulesTsv();
    const lines = raw.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.length > 0);
    const reversed = "\uFEFF" + [lines[0]!, ...lines.slice(1).reverse()].join("\r\n") + "\r\n";

    const normalIds = loadLocaleRuleRowsStrict().map((r) => r.ruleId).sort();
    const reversedIds = parseLocaleRulesTsvStrict(reversed).map((r) => r.ruleId).sort();
    assert.deepEqual(reversedIds, normalIds);
  });

  it("detects multi-meaning collisions without deleting either rule (e.g. VN H.)", () => {
    const rows = loadLocaleRuleRowsStrict();
    const collisions = detectRuleCollisions(rows);
    const vnH = collisions.find((c) => c.countryCode === "VN" && c.candidate === "H.");
    assert.ok(vnH, "Expected collision entry for VN H.");
    assert.ok(vnH.writtenForms.includes("Hòn"));
    assert.ok(vnH.writtenForms.includes("Huyện"));
  });

  it("keeps identical candidate isolated by country code (e.g. MY Sg. vs VN Sg.)", () => {
    const rows = loadLocaleRuleRowsStrict();
    const sgRows = rows.filter((r) => r.candidate === "Sg.");
    assert.ok(sgRows.some((r) => r.countryCode === "MY" && r.writtenForms.includes("Sungai")));
    assert.ok(sgRows.some((r) => r.countryCode === "VN" && r.writtenForms.includes("Sông")));
    assert.notEqual(
      sgRows.find((r) => r.countryCode === "MY")!.ruleId,
      sgRows.find((r) => r.countryCode === "VN")!.ruleId,
    );
  });

  it("issue #1: includes linked quickstart and ensures all relative README links are packaged", () => {
    const pkg = JSON.parse(readFileSync(resolve(process.cwd(), "package.json"), "utf8")) as {
      files?: string[];
    };
    const patterns = pkg.files ?? [];
    assert.equal(patterns.includes("examples/quickstart.mjs"), true, "package.json files must include examples/quickstart.mjs");
    assert.equal(patterns.includes("examples"), false, "do not broaden package.json files to the whole examples directory");
    assert.equal(existsSync(resolve(process.cwd(), "examples/quickstart.mjs")), true);

    const isPackaged = (relPath: string): boolean => {
      const normalized = relPath.replace(/^\.\//, "");
      if (["LICENSE", "README.md", "package.json"].includes(normalized)) return true;
      return patterns.some((pat) => {
        const clean = pat.replace(/^\.\//, "").replace(/\/$/, "");
        if (clean === normalized) return true;
        if (clean.includes("*")) {
          const escaped = clean.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[^/]*");
          return new RegExp(`^${escaped}$`).test(normalized);
        }
        return normalized.startsWith(`${clean}/`);
      });
    };

    const broken: string[] = [];
    for (const readme of ["README.md", "README.ja.md"]) {
      const full = resolve(process.cwd(), readme);
      if (!existsSync(full)) continue;
      const text = readFileSync(full, "utf8");
      for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
        const rawTarget = (match[1] ?? "").trim();
        if (!rawTarget || /^(?:https?:|mailto:|#)/i.test(rawTarget)) continue;
        const target = rawTarget.split("#")[0] ?? "";
        if (!target) continue;
        if (!existsSync(resolve(process.cwd(), target)) || !isPackaged(target)) {
          broken.push(`${readme} -> ${target}`);
        }
      }
    }
    assert.deepEqual(broken, [], `Unpackaged or missing README link targets: ${broken.join(", ")}`);
  });
});
