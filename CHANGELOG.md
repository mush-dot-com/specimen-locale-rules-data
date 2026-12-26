# Changelog

## 0.2.1

- Include the linked quickstart example in the package and test README links.

## 0.2.0 (2026-12-21)
- Added `validateLocaleRulesTsv(text)` with 1-based line numbers, column names, BOM/CRLF support, header checks, duplicate row detection, and strict URL/policy/candidate validation.
- Added `parseLocaleRulesTsvStrict(text)`, `LocaleRulesValidationError`, and `loadLocaleRuleRowsStrict()`.
- Added order-independent stable `ruleId` + `entryIds` backed by `data/rule-ids.tsv`, keeping `data/locale-rules-addon.tsv` 8-column schema unchanged.
- Added `detectRuleCollisions(rows)` preserving all colliding meanings.
- Documented full 11-policy matrix and 148-row/9-country counts in `data/README.md`.
- Added `files` allowlist, `engines`, bilingual README, and CI workflow.

## 0.1.0 (2026-12-21)
- Initial extraction from `specimen-field-label-kit` and `specimen-locality-expander`.
