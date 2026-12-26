# specimen-locale-rules-data

Browse 148 place-name rules across nine country and region codes. Check which abbreviations are ambiguous, protected or suitable for a specific context.

**[Try it in your browser](https://mush-dot-com.github.io/specimen-locale-rules-data/)** · [All 7 tools / 用途別一覧](#biolabeler-tools) · [Release files](https://github.com/mush-dot-com/specimen-locale-rules-data/releases/latest) · [Companion project](https://github.com/mush-dot-com/specimen-locality-expander)

Search for California and follow Source to check when CA applies.<br>
「California」で検索し、Sourceから略記の根拠を確認できます。

## Try it in Node.js 20+

Install from the GitHub release. Save the example as `example.mjs` and run `node example.mjs`.

[Open the runnable example / 実行用サンプル](examples/quickstart.mjs)

```sh
npm install https://github.com/mush-dot-com/specimen-locale-rules-data/releases/download/v0.2.1/specimen-locale-rules-data-0.2.1.tgz
```

```js
import { loadLocaleRuleRowsStrict } from "specimen-locale-rules-data/node";
console.log(loadLocaleRuleRowsStrict().length); // 148
```

These rules support human review. They do not infer coordinates. Coverage varies by country and historical period. Use fictional examples in issues and keep sensitive localities private.

## 日本語 / API

**JA** — 国別略記・保護・衝突ブロックルール表（`data/locale-rules-addon.tsv`: 148 行 / 9 か国・地域）と、厳格バリデータ・安定 `ruleId` を提供するデータ専用 OSS パッケージ。  
**EN** — Single-source country-scoped abbreviation, protection, and collision rules TSV (148 rows / 9 countries & regions) with strict validation and order-independent stable `ruleId`s.

## 主なAPI / Key APIs
- `validateLocaleRulesTsv(text)` — 行番号（1始まり・ヘッダ含む）・列名付きの検証結果を返す（BOM / CRLF 対応）
- `parseLocaleRulesTsvStrict(text)` — error 1件以上で `LocaleRulesValidationError` を投げる
- `parseLocaleRulesTsv(text)` — 互換用パーサ（未知 policy は `typed_review`）
- `computeStableRuleId(parts)` / `detectRuleCollisions(rows)`

## 制限・注意 / Limitations & Rights
- `data/locale-rules-addon.tsv` の8列構成はそのまま維持。安定ID対応表は `data/rule-ids.tsv`。
- 各行の `source_url` は出典参照であり、原資料全文の再配布許可ではない。座標なし。
- ポリシー別表と国別集計は [data/README.md](./data/README.md) を参照。

## コマンド / Commands (PowerShell)
```powershell
npm ci
npm run typecheck
npm run build
npm test
npm pack --dry-run --json
```

## 変更履歴・ライセンス
- [CHANGELOG.md](./CHANGELOG.md) / [THIRD-PARTY-LICENSES.md](./THIRD-PARTY-LICENSES.md) / [DATA-SOURCES-AND-LICENSES.md](./DATA-SOURCES-AND-LICENSES.md)

[MIT license](LICENSE) · See data notices above.

## BioLabeler tools

Choose by task. Each demo works with sample data. Please keep real collecting sites out of public issues.

| Task / 用途 | Source / コード | Try / 体験 |
|---|---|---|
| Check browser GPS readings · GPS測位の品質判定 | [field-gps-quality](https://github.com/mush-dot-com/field-gps-quality) | [Demo](https://mush-dot-com.github.io/field-gps-quality/demo/) |
| Format a field label · 採集ラベルの作成 | [specimen-field-label-kit](https://github.com/mush-dot-com/specimen-field-label-kit) | [Demo](https://mush-dot-com.github.io/specimen-field-label-kit/) |
| Expand label abbreviations · 地名略語の展開 | [specimen-locality-expander](https://github.com/mush-dot-com/specimen-locality-expander) | [Demo](https://mush-dot-com.github.io/specimen-locality-expander/) |
| Look up regional rules · 国別ルールの確認 | **specimen-locale-rules-data** | [Demo](https://mush-dot-com.github.io/specimen-locale-rules-data/) |
| Trace a historical locality · 旧地名の照合 | [specimen-locality-kit](https://github.com/mush-dot-com/specimen-locality-kit) | [Demo](https://mush-dot-com.github.io/specimen-locality-kit/) |
| Inspect historical evidence · 旧地名の根拠資料 | [specimen-world-history-data](https://github.com/mush-dot-com/specimen-world-history-data) | [Demo](https://mush-dot-com.github.io/specimen-world-history-data/) |
| Check natural feature coverage · 山・川などの収録範囲 | [specimen-natural-places-data](https://github.com/mush-dot-com/specimen-natural-places-data) | [Demo](https://mush-dot-com.github.io/specimen-natural-places-data/) |
