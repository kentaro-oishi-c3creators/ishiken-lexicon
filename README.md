# ISHIKEN LEXICON — by C³ Creators

好奇心から生まれた独自概念のポートフォリオ兼、生きている概念辞典。  
人生哲学・認知・AI技術・事業創造を横断する言葉たちを、発祥や変遷のストーリーごと展示・育成するギャラリーサイトです。

> **Keep Touching Childlike.**  
> 完成した学術理論を主張する場所ではなく、探究から生まれた言葉を育てていく場所。

---

## 主な特徴

- **白を基調としたギャラリーデザイン + ライト／ダーク切替**
- **スマートフォン・PC両対応のレスポンシブ設計**
- **概念カード & 辞典インデックス一覧の切り替え**
- **多軸フィルタ & 即時検索（`/` または `Cmd/Ctrl + K`）**
  - カテゴリ別（人生・探究 / 認知・自己モデル / AI・技術・変革 / 事業・創造）
  - 成立区分別（独自命名 / 既存概念の独自発展 / 独自解釈・再定義 / 構造比喩・モデル）
- **概念の星座マップ（Concept Constellation）**：言葉同士のつながりをSVGネットワークで可視化
- **偶然の出会い（Touch then Watch）& 概念の化学反応（Concept Fusion）**：ランダムな1語や2語の掛け合わせから新しい問いを発見
- **公開前確認・編集キュレーションパネル**：未確認の概念（`FMP`、`AII`、`V2B`、`CAITEN`、`ORIGAMI`、`Application Factory`）をデフォルト表示から除外しつつ、ローカルで確認可能

---

## ローカルでの起動・検証

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動 (http://localhost:3000)
npm run dev

# 非公開情報混入チェック
npm run audit:privacy

# 静的サイトビルド (out/ へ出力)
npm run build
```

---

## 新しい概念の追加・編集手順

概念データは [`src/data/concepts.ts`](src/data/concepts.ts) の配列 `CONCEPTS` で一元管理されています。

1. `src/data/concepts.ts` を開きます。
2. `CONCEPTS` 配列の末尾（または該当カテゴリセクション）に以下の形式でオブジェクトを 1 つ追加します。

```ts
{
  id: "your-concept-slug",
  code: "LX-22",
  term: "新しい概念名",
  englishTitle: "English Subtitle",
  japaneseTitle: "日本語サブタイトル",
  category: "philosophy", // "philosophy" | "cognition" | "technology" | "creation"
  originType: "original_coinage", // "original_coinage" | "creative_evolution" | "reinterpretation" | "structural_metaphor"
  coinedAt: "2026.12",
  status: "published", // 公開前に確認したい場合は "pending_review"
  oneLiner: "一言で表す定義。",
  summary: "2〜3文のわかりやすい概要。",
  genesis: "どんな好奇心や対話から生まれたかの背景。",
  evolution: [
    "最初の気づき",
    "言葉への結晶化",
  ],
  nuance: "この概念が主張しないこと・既存概念との区別。",
  inquiryPrompt: "この言葉を使って読者に投げかけたい問い。",
  tags: ["タグ1", "タグ2"],
  relatedIds: ["five", "t2w"], // つながる概念の id を指定
}
```

3. ファイルを保存すると、ギャラリーカード・辞典一覧・検索・星座マップ・ランダム遭遇のすべてに自動で反映されます。

### 公開前確認リスト（`pending-review.ts`）からの昇格方法
- [`src/data/pending-review.ts`](src/data/pending-review.ts) にある要確認概念（`FMP`, `AII`, `V2B`, `CAITEN`, `ORIGAMI`, `Application Factory`）のうち、表記や公開範囲が確定したものは、内容を編集して `src/data/concepts.ts` へ移し、`status: "published"` にしてください。
- 詳細は [`REVIEW_CHECKLIST.md`](REVIEW_CHECKLIST.md) をご覧ください。

---

## GitHub 公開・ホスティング手順

### 推奨リポジトリ名とホスティング構成
既存の `kentaro-oishi-c3creators` のリポジトリ命名規則（`jarvis-companion`, `deer-empire-nara`, `lumen-analytics` 等）に合わせて、以下の新規パブリックリポジトリを推奨します。

- **推奨リポジトリ名**: `kentaro-oishi-c3creators/ishiken-lexicon`
- **推奨ホスティング**: **GitHub Pages**（静的エクスポート `output: "export"` 対応済み・`.github/workflows/deploy.yml` 同梱）または **Vercel**

### GitHub Pages での公開手順
1. [`REVIEW_CHECKLIST.md`](REVIEW_CHECKLIST.md) とアプリ上の「公開前確認」パネルで公開内容を確認する。
2. 機械チェックを実行する：
   ```bash
   npm run audit:privacy
   npm run build
   ```
3. GitHub で新規パブリックリポジトリ `kentaro-oishi-c3creators/ishiken-lexicon` を作成し、ローカルからプッシュする：
   ```bash
   git add .
   git commit -m "feat: initial release of ISHIKEN LEXICON"
   gh repo create kentaro-oishi-c3creators/ishiken-lexicon --public --source=. --remote=origin --push
   ```
4. GitHub リポジトリの **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定すると、`.github/workflows/deploy.yml` により自動でビルド＆デプロイされます。
   - 公開URL: `https://kentaro-oishi-c3creators.github.io/ishiken-lexicon/`

### Vercel を使う場合
- `vercel` に接続してデプロイする場合、`NEXT_PUBLIC_BASE_PATH` は未設定（ルート `/`）のまま静的出力 `out/` または Next.js としてそのまま公開できます。
