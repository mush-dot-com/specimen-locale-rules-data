# Locality rules · 148 records across 9 country and region codes

See the source_url column for each rule. Preserve the original label when reviewing candidates.

## ポリシー別ルール表（短縮可否 / 展開可否 / 適用条件）

| `scope_policy` | 短縮（07） | 展開（05） | 必要条件・注意 |
|---|---|---|---|
| `protect_full` | **禁止** | 対象外（`candidate` 空） | 固有名詞要素の保護（`CA`: `Mount`, `DZ`: `Oued`/`Djebel` 等） |
| `blocked_collision` | **禁止** | 全候補並列（要確認） | 複数語に衝突するため自動選択禁止（`MY P.`, `VN H.`, `US R` 等） |
| `historical_search_only` | **禁止（印刷不可）** | 警告付き展開 | 歴史検索専用（`ZA` 旧州 `OFS`, `C`, `N`, `T`） |
| `historic_standard_review` | **禁止（現代印刷）** | 警告付き展開 | 旧規格・廃止略記（`VN` `Huyện`, `TX.`, `TT.`, `Q.`） |
| `print_opt_in` | 明示選択時のみ | 展開可 | 伝統的印刷略記（`CA` `B.C.` 等） |
| `postal_opt_in` | 明示選択時のみ（国名維持） | 展開可（国なし曖昧） | 郵便コード（`US CA`, `CA BC` 等） |
| `topographic_style_review` | 明示選択時のみ（国＋種別一致） | 展開可（国なし交差警告） | 地形図スタイル（`MY Bkt.`, `VN N.`, `MX C.` 等） |
| `census_style_review` | 明示選択時のみ | 警告付き展開 | 統計資料ごとの揺れあり（`ZA` `GP` / `GT`） |
| `historical_map_review` | 明示選択時のみ | 展開可 | 歴史地図略記 |
| `typed_review` | 明示選択時のみ | 展開可 | 行政・地物種別確認後のみ |
| `translation_style_review` | 明示選択時のみ | 展開可 | 翻訳表記（`TW` 道路 `St.` 等） |

## 現行収録件数（148 行 / 9 か国・地域）

| 国コード | 行数 |
|---|---:|
| `CA` | 33 |
| `DZ` | 2 |
| `MX` | 1 |
| `MY` | 17 |
| `TH` | 5 |
| `TW` | 4 |
| `US` | 55 |
| `VN` | 18 |
| `ZA` | 13 |
| **合計** | **148** |

`data/rule-ids.tsv` は行順や注記変更に依存しない安定 ID 対応表です。各行の `source_url` は出典参照であり、原資料全文の再配布許可を示すものではありません。
