import type { ConceptEntry, HoldCandidate } from "./concepts";

/**
 * 公開前確認対象（デフォルトの公開ギャラリーからは除外）
 *
 * `01_concepts_public_draft.md` において表記・正式展開・公開範囲が未確定、
 * または本人確認待ちとしてマークされた概念です。
 * 公開する準備が整った項目は、表記・定義を確認のうえ `src/data/concepts.ts` へ
 * `status: "published"` として移動・昇格してください。
 */
export const PENDING_REVIEW_CONCEPTS: ConceptEntry[] = [
  {
    id: "fmp",
    code: "PR-01",
    term: "FMP",
    englishTitle: "Fusioning Multi Potentialite（表記要確認）",
    japaneseTitle: "知識と領域を融合するマルチポテンシャライト",
    reading: "エフエムピー",
    category: "philosophy",
    originType: "creative_evolution",
    coinedAt: "2025.02（回想整理）",
    status: "pending_review",
    reviewNote:
      "Fusioning Multi Potentialite / Fusing Multi Potentialite 等の表記揺れあり。初出原典の表記確認後に公開可否を決定。",
    oneLiner:
      "複数の領域を横断するだけでなく、その知識や経験を融合して新しい価値を生み出す人。",
    summary:
      "マルチポテンシャライト（多様な興味・領域を横断する人）の概念を出発点に、単に複数分野を行き来するだけでなく「それらを融合（Fusion）させて新しい価値へ編み直す姿勢」へと独自に発展させた人物・役割モデル。",
    genesis:
      "TED等で知った Multipotentialite の概念を受け止め、2025年2月頃の対話を通じて自分なりの表現へと発展させた記憶に基づく整理。",
    evolution: [
      "Multipotentialite（多領域への好奇心）との出会い",
      "「横断」から「融合（Fusion）」への意味の拡張",
      "表記（Fusioning / Fusing）および初出確認待ち",
    ],
    nuance:
      "正式な英語表記が仮段階のため、初出原典の確認完了までは公開対象から除外（確認用プレビューのみ）。",
    inquiryPrompt:
      "あなたが持つ「一見無関係な2つの興味」を融合させたとき、どんな新しい問いや価値が生まれそうですか？",
    tags: ["要表記確認", "越境", "融合", "マルチポテンシャライト"],
    relatedIds: ["c3", "explorarity", "transformation-architect"],
  },
  {
    id: "aii",
    code: "PR-02",
    term: "AII",
    englishTitle: "AI Intent Interface（正式展開要確認）",
    japaneseTitle: "AIの意図と実行を仲介する信頼境界",
    reading: "エーアイアイ",
    category: "technology",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "pending_review",
    reviewNote: "略称の正式な英語展開が未確定のため、確認後に公開対象へ昇格。",
    oneLiner:
      "AIの意図とシステムの実行を仲介し、権限・制約を守るためのインターフェース。",
    summary:
      "AIが生成した提案を直接システム実行に繋ぐのではなく、スキーマ・権限・業務ルール・冪等性などを決定論的に検証したうえで現実へ反映するための仲介レイヤー。",
    genesis:
      "AI Square の設計思想を深めるなかで、「AIの賢さ」と「現実を変更する権限」を同じ場所に置かないための境界層として構想された。",
    evolution: [
      "AI出力を「命令」ではなく「申請（Proposal）」として扱う設計",
      "AI Square における検証・制約インターフェースとしての AII 構想",
      "正式英語展開の確認待ち",
    ],
    nuance:
      "AII の正式な英語展開名称が未確定のため、確定後に AI Square と並べて公開予定。",
    inquiryPrompt:
      "AIに任せたい「提案・発想」と、絶対にシステムや人間がゲートを守るべき「実行」の境界線はどこですか？",
    tags: ["要名称確認", "AI Square", "安全境界", "システム設計"],
    relatedIds: ["ai-square", "stable-core-plastic-edge", "utb"],
  },
  {
    id: "v2b",
    code: "PR-03",
    term: "V2B",
    englishTitle: "Visionary Value Barista（表記・定義要確認）",
    japaneseTitle: "相手に合わせた価値を淹れるバリスタ",
    reading: "ブイツービー",
    category: "creation",
    originType: "structural_metaphor",
    coinedAt: "2025.02（回想整理）",
    status: "pending_review",
    reviewNote: "初出対話での正確な表記・定義を確認したうえで詳細を公開予定。",
    oneLiner: "相手に価値を届けることをバリスタにたとえた役割名。",
    summary:
      "相手のその日の状態・好み・文脈を見極めながら、最適な形で価値を調合して差し出す役割をバリスタになぞらえた比喩。",
    genesis:
      "2025年2月の対話に由来すると整理されている役割表現。初出の文脈を確認中。",
    evolution: [
      "価値提供を「相手の文脈に合わせて淹れる」比喩として着想",
      "初出確認待ち（公開前レビュー保留）",
    ],
    nuance:
      "事業・創造カテゴリの確認対象。初出記録の照合後に公開範囲を決定する。",
    inquiryPrompt:
      "今日あなたが届ける仕事や表現を「一杯のコーヒー」にたとえるなら、目の前の相手にとって一番心地よい温度とブレンドは何ですか？",
    tags: ["要確認", "役割比喩", "価値提供", "事業・創造"],
    relatedIds: ["4c", "transformation-architect"],
  },
  {
    id: "caiten",
    code: "PR-04",
    term: "CAITEN",
    englishTitle: "CAITEN（英語展開未確定・公開前確認）",
    japaneseTitle: "学習・実行・変革を循環させる統合構想",
    reading: "カイテン",
    category: "creation",
    originType: "original_coinage",
    coinedAt: "2026",
    status: "pending_review",
    reviewNote: "英語展開が未確定であり、事業・創造領域の公開範囲確認待ち。",
    oneLiner: "学習・実行・変革を循環させる統合構想。「回転」に由来。",
    summary:
      "学び（Learning）、実践（Execution）、構造の変革（Transformation）を一度きりの直線ではなく、滑らかに回り続けるループとして設計する統合構想。",
    genesis:
      "探究と事業創造を別々のフェーズに分けず、回りながら育つ循環構造を「回転（CAITEN）」という言葉に託して構想。",
    evolution: [
      "「回転」に由来する循環モデルの着想",
      "英語バックロニム展開・公開範囲の確認待ち",
    ],
    nuance:
      "英語展開が未確定かつ事業構想に関わるため、公開前確認リストにて管理。",
    inquiryPrompt:
      "今のプロジェクトで「作って終わり」になっている部分を、次へ学びが戻る循環（回転）に変えるとしたらどこですか？",
    tags: ["要確認", "循環", "事業・創造", "英語展開未確定"],
    relatedIds: ["utb", "t2w", "application-factory"],
  },
  {
    id: "origami",
    code: "PR-05",
    term: "ORIGAMI",
    englishTitle: "ORIGAMI（英語展開未確定・公開範囲要確認）",
    japaneseTitle: "組織の応答・異常検知・停止・修復・学習の構想",
    reading: "オリガミ",
    category: "creation",
    originType: "original_coinage",
    coinedAt: "2026",
    status: "pending_review",
    reviewNote: "英語展開未確定。公開する範囲は本人確認後に決定。",
    oneLiner:
      "組織の応答・異常検知・停止・修復・学習を改善する構想。",
    summary:
      "組織やシステムがトラブルや変化に直面したとき、気合や根性で押し切るのではなく、異常を早く検知し、安全に止まり、しなやかに修復して次の学びへ折り畳む仕組みを扱う構想。",
    genesis:
      "変化に対して壊れにくく学び直せる組織・判断構造の探究から生まれた構想。",
    evolution: [
      "異常検知・停止・修復・学習のサイクルの整理",
      "英語展開および公開範囲の確認待ち",
    ],
    nuance:
      "事業・組織構想としての公開範囲と英語展開を確認中のため、公開前確認リストで管理。",
    inquiryPrompt:
      "うまくいかないサインが見えたとき、無理に突き進むのではなく「美しく止まって学び直す」ための折り目はどこにありますか？",
    tags: ["要確認", "組織学習", "レジリエンス", "事業・創造"],
    relatedIds: ["stable-core-plastic-edge", "caiten", "five"],
  },
  {
    id: "application-factory",
    code: "PR-06",
    term: "Application Factory",
    englishTitle: "Application Factory（公開前確認）",
    japaneseTitle: "AI×人間の協働によるアプリ生成・改善の仕組み",
    reading: "アプリケーション・ファクトリー",
    category: "creation",
    originType: "creative_evolution",
    coinedAt: "2026",
    status: "pending_review",
    reviewNote: "事業・創造カテゴリの公開前確認対象。",
    oneLiner:
      "AIと人間の協働によってアプリケーション生成・検証・改善を仕組み化する構想。",
    summary:
      "思いついたアイデアや課題を、AIとの対話・設計・実装・検証のラインに乗せることで、個人や小さなチームでも軽やかにアプリケーションを生み出し育て続けられる仕組みの構想。",
    genesis:
      "AIによる開発コストの劇的な低下を背景に、「小さな実験を次々と形にして現実で確かめる工房」として構想された。",
    evolution: [
      "AI協働による高速プロトタイピングの実践",
      "生成・検証・改善を仕組み化する「Factory」構想へ",
      "事業構想としての公開範囲確認待ち",
    ],
    nuance:
      "既存名称の独自応用であり、公開範囲を本人確認のうえで決定する構想段階の項目。",
    inquiryPrompt:
      "もし「思いついたアイデアをその日のうちに動く形にして試せる工房」を持てたら、最初に何を1つ作りますか？",
    tags: ["要確認", "AI協働", "アプリ生成", "事業・創造"],
    relatedIds: ["ai-square", "utb", "five", "caiten"],
  },
];

/**
 * 保留候補（原典・定義未確認のため今回リストからも除外）
 */
export const HOLD_CANDIDATES: HoldCandidate[] = [
  {
    term: "GDI",
    categoryLabel: "保留候補",
    reason: "正式名称・定義の原典が未確認。確認後に追加検討。",
  },
  {
    term: "Sustainability Debt",
    categoryLabel: "保留候補",
    reason: "定義・原典が未確認。Semantic Debt / Sustainable Explorarity との整理待ち。",
  },
  {
    term: "HERO",
    categoryLabel: "保留候補",
    reason: "正式名称・定義の原典が未確認。確認してから追加。",
  },
];
