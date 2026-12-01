# 公開前確認チェックリスト（ISHIKEN LEXICON）

GitHubへのPush・公開前に、以下の項目をご確認ください。

## 1. 公開対象と除外対象の境界確認

### 公開済み（デフォルトのギャラリーに表示：21件）
- **人生・探究 (11件)**: `FIVE`, `T2W`, `Keep Touching Childlike`, `C³`, `4C`, `Explorarity`, `Sustainable Explorarity`, `赤の女王の微笑み`, `Digital Hermit`, `Connectivity Autonomy`, `Time Crafting`
- **認知・自己モデル (4件)**: `MAI`, `Stable Core / Plastic Edge`, `Self ≈ Update Rule`, `認知的WHITE`
- **AI・技術・変革 (6件)**: `AI Square（AI²）`, `UTB`, `Transformation Architect`, `Unified Knowledge State`, `Semantic Debt`, `Cross-Chat Intelligence`

### 公開対象から除外中（要確認プレビューに分離：6件）
`src/data/pending-review.ts` に分離されており、デフォルトの公開サイトには表示されません。確認後に公開したいものだけを `src/data/concepts.ts` へ移動して `status: "published"` に変更してください。
- `FMP`（Fusioning / Fusing Multi Potentialite の表記揺れ・初出確認待ち）
- `AII`（略称の正式な英語展開が未確定）
- `V2B`（Visionary Value Barista の初出確認待ち）
- `CAITEN`（事業・創造構想／英語展開未確定・公開範囲確認待ち）
- `ORIGAMI`（事業・創造構想／英語展開未確定・公開範囲確認待ち）
- `Application Factory`（事業・創造構想／公開範囲確認待ち）

### 保留候補（リストからも除外：3件）
- `GDI` / `Sustainability Debt` / `HERO`（原典・定義未確認）

## 2. 非公開情報・セキュリティチェック
- [x] `02_sources_private.md` は本リポジトリに含まれていない
- [x] Google Drive / Google Docs の個人リンクは含まれていない
- [x] 個人情報・勤務先・顧客名・社内プロジェクト固有名詞は含まれていない
- [x] `npm run audit:privacy` で `src/`, `public/`, `out/` を機械検査し 0 件であることを確認済み

## 3. 公開前のおすすめ最終ステップ
1. ローカルでサイトを開き、右上の「公開 21 / 保留 6」ボタンからプレビューを切り替え、6件の要確認概念を含めるか除外したままにするかを決める。
2. 公開しない要確認概念をビルド成果物からも完全に消したい場合は、`src/data/pending-review.ts` から該当オブジェクトを削除（または `PENDING_REVIEW_CONCEPTS` を空配列に）する。
3. 問題なければ新規リポジトリ（推奨名: `kentaro-oishi-c3creators/ishiken-lexicon`）へ Push して公開する。
