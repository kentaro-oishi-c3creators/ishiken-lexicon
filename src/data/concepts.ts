export type ConceptCategory =
  | "philosophy"
  | "cognition"
  | "technology"
  | "creation";

export type OriginType =
  | "original_coinage"
  | "creative_evolution"
  | "reinterpretation"
  | "structural_metaphor";

export interface ConceptEntry {
  id: string;
  code: string;
  term: string;
  englishTitle: string;
  japaneseTitle: string;
  reading?: string;
  category: ConceptCategory;
  originType: OriginType;
  coinedAt: string;
  status: "published" | "pending_review";
  reviewNote?: string;
  oneLiner: string;
  summary: string;
  genesis: string;
  evolution: string[];
  nuance: string;
  inquiryPrompt: string;
  tags: string[];
  relatedIds: string[];
  featured?: boolean;
}

export interface HoldCandidate {
  term: string;
  categoryLabel: string;
  reason: string;
}

export const CATEGORY_META: Record<
  ConceptCategory,
  {
    label: string;
    englishLabel: string;
    description: string;
    accentLight: string;
    accentDark: string;
    badgeClass: string;
    nodeColor: string;
  }
> = {
  philosophy: {
    label: "人生・探究",
    englishLabel: "Life & Exploration",
    description: "自由、好奇心、余白、生き方の姿勢から生まれた言葉",
    accentLight: "#0369A1",
    accentDark: "#38BDF8",
    badgeClass:
      "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800/70",
    nodeColor: "#0EA5E9",
  },
  cognition: {
    label: "認知・自己モデル",
    englishLabel: "Cognition & Self",
    description: "知能の働き方、自己更新、余白と構造を捉えるレンズ",
    accentLight: "#B45309",
    accentDark: "#FBBF24",
    badgeClass:
      "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70",
    nodeColor: "#F59E0B",
  },
  technology: {
    label: "AI・技術・変革",
    englishLabel: "AI, Systems & Architecture",
    description: "AIとの協働、意味を保つ変換、知識状態の設計思想",
    accentLight: "#0F766E",
    accentDark: "#2DD4BF",
    badgeClass:
      "bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800/70",
    nodeColor: "#14B8A6",
  },
  creation: {
    label: "事業・創造",
    englishLabel: "Creation & Venture",
    description: "価値の届け方、組織の学習、創造を仕組み化する構想",
    accentLight: "#6D28D9",
    accentDark: "#A78BFA",
    badgeClass:
      "bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800/70",
    nodeColor: "#8B5CF6",
  },
};

export const ORIGIN_META: Record<
  OriginType,
  {
    label: string;
    englishLabel: string;
    description: string;
  }
> = {
  original_coinage: {
    label: "独自命名",
    englishLabel: "Original Coinage",
    description: "探究や対話のなかで新しく名づけた言葉",
  },
  creative_evolution: {
    label: "既存概念の独自発展",
    englishLabel: "Creative Evolution",
    description: "既存の概念や枠組みを出発点に拡張した表現",
  },
  reinterpretation: {
    label: "独自解釈・再定義",
    englishLabel: "Reinterpretation",
    description: "既存の言葉に新しい文脈と意味づけを与えたもの",
  },
  structural_metaphor: {
    label: "構造比喩・モデル",
    englishLabel: "Structural Metaphor",
    description: "世界や自己の働き方を捉えるための仮説モデル・比喩",
  },
};

/**
 * ISHIKEN LEXICON — Public & Review Concepts
 *
 * 【新しい概念の追加方法】
 * この配列 `CONCEPTS` に 1 オブジェクト追加するだけで、
 * ギャラリーカード・検索・カテゴリ・関係マップ・ランダム遭遇に自動反映されます。
 * 公開前に確認したい概念は `status: "pending_review"` にすると、
 * デフォルトの公開表示からは自動的に除外されます。
 */
export const CONCEPTS: ConceptEntry[] = [
  // =========================================================================
  // 人生・探究 (Life & Exploration)
  // =========================================================================
  {
    id: "five",
    code: "LX-01",
    term: "FIVE",
    englishTitle: "Financial Independence, Voluntary Exploration",
    japaneseTitle: "経済的自立と自発的探究",
    reading: "ファイブ",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026.11 — 2026.12",
    status: "published",
    oneLiner: "経済的な必要性から独立し、自発的に探究する人生戦略。",
    summary:
      "FIRE（早期退職）をAI時代に再考したところから生まれた生き方の構想。AIや仕組みが経済活動を支えられるなら、仕事から退くことではなく「自発的に探究すること」や「何に時間を使うかを自分で選ぶこと」を中心に置けるのではないか、という問いから結晶化した。",
    genesis:
      "2026年11月25日の対話から誕生。当初は FIFE（Free Exploration）として試案されたが、発音や覚えやすさ、そして「自発的（Voluntary）」に選ぶというニュアンスを込めて、12月1日に FIVE として正式名称が確定した。",
    evolution: [
      "FIRE（Financial Independence, Retire Early）への違和感：「早期退職そのものが目的か？」",
      "FIFE（Free Exploration）の試案：AI時代の自由な探索を言語化",
      "FIVE（Voluntary Exploration）の確定：数字の5の親しみやすさと自発性を統合",
      "技術的自律性・Digital Hermit・認知的WHITEとの接続：「探究しない自由」も含む構想へ",
    ],
    nuance:
      "数字の5つの要素を意味する略称ではなく、覚えやすさから選ばれた名称。経済的自立は目的ではなく手段であり、探究や収益化を義務にするものでもない。また、AIによる経済的成功を保証する理論ではない。",
    inquiryPrompt:
      "もし生活のための競争から自由になれたら、あなたは今日、何に触れて、何を探究しない自由を選びますか？",
    tags: ["人生戦略", "自律性", "AI時代", "探究", "自由"],
    relatedIds: [
      "digital-hermit",
      "connectivity-autonomy",
      "cognitive-white",
      "time-crafting",
      "red-queen-smile",
      "keep-touching-childlike",
    ],
    featured: true,
  },
  {
    id: "t2w",
    code: "LX-02",
    term: "T2W",
    englishTitle: "Touch then Watch",
    japaneseTitle: "まず触れ、観察する",
    reading: "ティーツーダブリュー",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026.10",
    status: "published",
    oneLiner: "まず触れて、その結果を観察する。未知への接触を起点に理解を深める探究姿勢。",
    summary:
      "頭の中で完璧な計画や結論を組み立ててから動くのではなく、まずは小さく未知へ触れてみる（Touch）。そして、そこで起きた現実の反応を評価や採点ではなくそのまま見つめる（Watch）ことで、次の仮説を育てる探究の基本動作。",
    genesis:
      "日々の実験やAIとの対話、未知のツールやテーマへの向き合い方を振り返るなかで、探究が自然に回り始める瞬間の共通パターンとして抽出された。",
    evolution: [
      "理論の暗記より「試して反応を見る」体験の蓄積",
      "Touch（まず触れる）と Watch（反応をそのまま観る）の2段階への圧縮",
      "Keep Touching Childlike や MAI の行動ループとの合流",
    ],
    nuance:
      "Watchは成果を無理に採点・コントロールすることではなく、現実から返ってきた事実と反応をそのまま受け取る姿勢を指す。",
    inquiryPrompt:
      "いま考えすぎて足が止まっていることのうち、今日「1分だけ触れて観察する」ことができるものは何ですか？",
    tags: ["探究姿勢", "実験", "観察", "プロトタイピング"],
    relatedIds: [
      "keep-touching-childlike",
      "mai",
      "explorarity",
      "c3",
      "self-update-rule",
    ],
    featured: true,
  },
  {
    id: "keep-touching-childlike",
    code: "LX-03",
    term: "Keep Touching Childlike",
    englishTitle: "Keep Touching Childlike",
    japaneseTitle: "子どものような好奇心で触れ続ける",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026",
    status: "published",
    oneLiner: "子どものような好奇心を保ち、未知の世界に触れ続けるモットー。",
    summary:
      "大人になるにつれて「正解を知っていること」や「失敗しないこと」が優先されがちになるなかで、あえて「なんで？」「面白そう！」と未知に触れ続けることを選ぶ生き方のモットー。C³ Creators の原点にある感覚。",
    genesis:
      "探究やプロフェッショナリズムを問い直すなかで、「Childlike を捨てて大人になるのではなく、Childlike であり続けるために賢く・誠実になる」という軸から生まれた合言葉。",
    evolution: [
      "Childlike な好奇心の言語化",
      "T2W（Touch then Watch）との結びつき",
      "C³ Creators と ISHIKEN LEXICON 全体の合言葉へ定着",
    ],
    nuance:
      "無責任さや幼さを肯定するものではなく、未知に対する開かれた好奇心を手放さないという意志の表現。なお、KTC は検討されたものの未採用の略称案。",
    inquiryPrompt:
      "最近、損得や評価を忘れて「これどうなってるんだろう？」と夢中で触れたものは何でしたか？",
    tags: ["モットー", "好奇心", "Childlike", "C³"],
    relatedIds: ["t2w", "c3", "4c", "five"],
    featured: true,
  },
  {
    id: "c3",
    code: "LX-04",
    term: "C³",
    englishTitle: "Childlike / Creative / Clever",
    japaneseTitle: "好奇心・創造・賢明な適用",
    reading: "シーキューブ",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2025 — 2026",
    status: "published",
    oneLiner: "好奇心を起点に、新しい可能性を創造し、賢く現実に適用する。",
    summary:
      "C³ Creators の名称にもつながる3つのC。子どものような好奇心（Childlike）で違和感や面白さを見つけ、見慣れた要素から新しい構造を生み出し（Creative）、現実の制約や文脈を踏まえて賢く届ける（Clever）という創造の姿勢。",
    genesis:
      "ものづくりや探究を続けるなかで見えてきた、単なる「思いつき」を「現実に届く形」へ変えるための3つの側面の掛け合わせ。",
    evolution: [
      "Childlike × Creative × Clever の3軸の言語化",
      "C³ Creators の活動理念としての採用",
      "Courage を加えた実践原則「4C」や「MAI」への展開",
    ],
    nuance:
      "能力の高低を測るスコアではなく、好奇心から現実への実装までを繋ぐ3つの役割のバランスを表す。",
    inquiryPrompt:
      "今のアイデアに足りていないのは、Childlikeな遊び心、Creativeな組み合わせ、Cleverな設計のどれですか？",
    tags: ["C³ Creators", "哲学", "創造", "プリンシプル"],
    relatedIds: ["4c", "keep-touching-childlike", "mai", "t2w"],
    featured: true,
  },
  {
    id: "4c",
    code: "LX-05",
    term: "4C",
    englishTitle: "Childlike / Creative / Clever / Courage",
    japaneseTitle: "違和感を価値へ届ける4つの役割",
    reading: "フォーシー",
    category: "philosophy",
    originType: "creative_evolution",
    coinedAt: "2026.10",
    status: "published",
    oneLiner: "C³に勇気を加える。違和感を観測し、仮説を作り、価値が届く方法を考え、行動する。",
    summary:
      "どれほど面白い違和感やアイデアがあっても、外へ出さなければ現実には届かない。C³ に 4つ目の C として Courage（勇気）を加えることで、否定される可能性を知りながらも対話し、あるいは伝え方を工夫して一歩踏み出す行動原則とした。",
    genesis:
      "2026年10月の対話のなかで、感じた違和感や貢献の意図を「どうすれば相手の意思決定に届く形へ設計できるか」を掘り下げたことから整理された。",
    evolution: [
      "C³（Childlike / Creative / Clever）の定着",
      "「ん？」という違和感を消さずに届けるための Courage の追加",
      "異論を言う勇気だけでなく「託す・保留する・修正する勇気」を含む4Cへ深化",
    ],
    nuance:
      "Courage は闇雲に突き進むことではなく、相手の状況や文脈を考える Clever さとセットで機能する。保留する勇気や方針を修正する勇気も含む。",
    inquiryPrompt:
      "いま感じている小さな違和感（「ん？」）を、相手や世界にとって受け取りやすい形にして届けるとしたら、どんな一歩が踏み出せますか？",
    tags: ["行動原則", "勇気", "伝達設計", "違和感"],
    relatedIds: ["c3", "keep-touching-childlike", "t2w"],
  },
  {
    id: "explorarity",
    code: "LX-06",
    term: "Explorarity",
    englishTitle: "Explorability of Environment",
    japaneseTitle: "探索可能性",
    reading: "エクスプロラリティ",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "探索可能性。新しい問い・接触・探索が生まれ得る環境の性質。",
    summary:
      "人生の選択や環境、ツール、仕事を選ぶときに「そこでどれだけ新しい問いに出会い、小さく試して学べるか」という探索のしやすさ・豊かさを指す言葉。完成された正解の多さではなく、未知への扉の開き具合を表す。",
    genesis:
      "2026年9月、キャリアや日々の活動環境を比較・言語化する過程で、「自分が本当に求めている環境の性質は何か」を一言で捉えるために生まれた。",
    evolution: [
      "問いの自由度・実験のしやすさ・短い学習ループの言語化",
      "それらを束ねる環境特性としての「Explorarity」の命名",
      "持続性を条件に加えた「Sustainable Explorarity」への発展",
    ],
    nuance:
      "刺激の多さや忙しさそのものではなく、「問い → 仮説 → 小さく試す → 学ぶ」のループが健全に回り得る開かれた性質を指す。",
    inquiryPrompt:
      "あなたが今いる環境は、次の新しい問いや「ちょっと試してみる」をどれくらい歓迎してくれていますか？",
    tags: ["環境設計", "探索", "好奇心", "キャリア観"],
    relatedIds: [
      "sustainable-explorarity",
      "stable-core-plastic-edge",
      "t2w",
    ],
    featured: true,
  },
  {
    id: "sustainable-explorarity",
    code: "LX-07",
    term: "Sustainable Explorarity",
    englishTitle: "Sustainability-Gated Exploration",
    japaneseTitle: "持続可能性を条件とした探索",
    reading: "サステナブル・エクスプロラリティ",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "持続可能性を条件として探索可能性を高める。探索と持続性を単純な加重平均にしない。",
    summary:
      "どんなに刺激的で探索可能性（Explorarity）が高くても、心身や生活の基盤（Sustainability）が壊れてしまえば探索は続かない。まず持続可能性のゲートを通したうえで、その範囲の中で探索可能性を最大化する、という非対称な設計思想。",
    genesis:
      "2026年9月の議論のなかで、「面白さと持続性は同じ秤で足し算できない」という気づきから生まれた。",
    evolution: [
      "Explorarity 単体での評価への違和感",
      "「Sustainability Gate を先に通す」という非対称構造の発見",
      "Stable Core / Plastic Edge との構造的統合",
    ],
    nuance:
      "安全第一で刺激のない場所へ逃げることではなく、むしろ探索を時間方向へ長く伸ばし続けるための土台づくりを意味する。",
    inquiryPrompt:
      "今追いかけてみたい面白い挑戦のために、まず守っておくべき「持続可能性の土台」は何ですか？",
    tags: ["持続可能性", "探索", "意思決定", "土台"],
    relatedIds: ["explorarity", "stable-core-plastic-edge", "five"],
  },
  {
    id: "red-queen-smile",
    code: "LX-08",
    term: "赤の女王の微笑み",
    englishTitle: "The Red Queen's Smile",
    japaneseTitle: "進化を脅威ではなく選択肢の増加として喜ぶ視点",
    reading: "あかのじょおうのほほえみ",
    category: "philosophy",
    originType: "reinterpretation",
    coinedAt: "2026.11",
    status: "published",
    oneLiner: "他者や技術の進化を自分への脅威だけでなく、選択肢や喜びを増やすものとして捉える。",
    summary:
      "生物学や競争論の「赤の女王仮説（周囲が走り続けるから、同じ場所に留まるためにも走り続けなければならない）」を反転・再解釈した言葉。AIや他者の進化を「追いつかなければならない恐怖」としてだけでなく、自分の世界や選択肢を広げてくれる追い風として微笑んで迎え入れる視点。",
    genesis:
      "2026年11月、AIの急速な進化と個人の創造性の関係を考察するなかで、外部の進化を取り込みながら自分の自由度を高める感覚に名前がついた。",
    evolution: [
      "「走り続けなければ置いていかれる」という赤の女王仮説の緊張感",
      "AIや外部技術の進歩を、自分の能力と選択肢を増やすパートナーとして見る転換",
      "FIVE の思想（技術進化を味方につける自律性）との合流",
    ],
    nuance:
      "競争や市場の変化がなくなるという楽観論ではなく、変化への向き合い方として「恐怖だけでなく可能性・喜びの側面も受け取る」ための独自の意味づけ。",
    inquiryPrompt:
      "最近「すごいな、追いつけないかも」と感じた技術の進化を、自分の遊び場や選択肢を増やす味方として使ってみるとしたら何ができますか？",
    tags: ["再解釈", "AI進化", "視点転換", "余裕"],
    relatedIds: ["five", "digital-hermit", "ai-square"],
  },
  {
    id: "digital-hermit",
    code: "LX-09",
    term: "Digital Hermit",
    englishTitle: "AI-Era Hermit",
    japaneseTitle: "AI時代の仙人",
    reading: "デジタル・ハーミット",
    category: "philosophy",
    originType: "reinterpretation",
    coinedAt: "2026.12",
    status: "published",
    oneLiner: "AI時代の仙人。人間はローカルに暮らし、AIはグローバルに活動するという未来像。",
    summary:
      "かつての隠遁は社会や経済活動との接点を手放すことを意味しがちだった。しかしAIが連絡・調査・実務の橋渡しを担えるなら、人間は静かなローカルな暮らしを味わいながら、AIを通じて世界規模の探究や創造に参加することも、あえて接続を切ることもできるという未来像。",
    genesis:
      "2026年12月1日、FIVE（経済的自立と自発的探究）の議論を深めるなかで、静かな生活とグローバルな知的好奇心が両立するイメージから生まれた。",
    evolution: [
      "FIVE における「何に時間を使うか選ぶ自由」の深化",
      "山でコーヒーを飲みつつ、AIが外の世界と協働するイメージの言語化",
      "Connectivity Autonomy・認知的WHITEとの接続",
    ],
    nuance:
      "特定のライフスタイルや物理的な移住を義務づけるものではなく、生活の場所と知的な活動範囲を自由に切り離して選べる可能性の比喩。",
    inquiryPrompt:
      "もしあなたの代わりにAIが世界とつながって動いてくれるなら、あなた自身はどこでどんな時間を味わいたいですか？",
    tags: ["未来像", "FIVE", "ローカル", "仙人"],
    relatedIds: ["five", "connectivity-autonomy", "cognitive-white", "red-queen-smile"],
  },
  {
    id: "connectivity-autonomy",
    code: "LX-10",
    term: "Connectivity Autonomy",
    englishTitle: "Autonomy of Connection",
    japaneseTitle: "接続と切断の自律性",
    reading: "コネクティビティ・オートノミー",
    category: "philosophy",
    originType: "original_coinage",
    coinedAt: "2026.12",
    status: "published",
    oneLiner: "社会やAIへの接続・切断を自ら選ぶ自由。",
    summary:
      "常時オンラインで反応し続けることが前提になりがちな現代において、「いつAIや社会に接続し、いつ意識的に切断して自分だけの時間に戻るか」を自分の意思で選べること。つながる自由だけでなく、つながらない自由を対等に扱う。",
    genesis:
      "Digital Hermit や 認知的WHITE を考えるなかで、「AIを使うことも、使わずに思考を温めることも選べる自由」を独立した概念として切り出した。",
    evolution: [
      "常時接続による思考の均質化・疲労への気づき",
      "接続（Connect）と切断（Disconnect）の主導権を自分に戻す定義",
    ],
    nuance:
      "社会からの孤立を推奨するものではなく、接続のスイッチを他者や通知ではなく自分の手元に持つという自律性の原則。",
    inquiryPrompt:
      "今日あなたが「あえてオフにする」ことで守れる思考や感覚は、どこにありますか？",
    tags: ["自律性", "自由", "デジタルデトックス", "AI"],
    relatedIds: ["digital-hermit", "cognitive-white", "five"],
  },
  {
    id: "time-crafting",
    code: "LX-11",
    term: "Time Crafting",
    englishTitle: "Crafting the Quality of Time",
    japaneseTitle: "時間の性質を選ぶ実践",
    reading: "タイムクラフティング",
    category: "philosophy",
    originType: "reinterpretation",
    coinedAt: "2024.02 — 2026.12",
    status: "published",
    oneLiner: "時間の効率だけではなく、時間の性質を自分で選ぶ実践。",
    summary:
      "予定を詰め込んで生産性を上げることではなく、「ぼーっとする時間」「夢中で触れる時間」「誰かと味わう時間」など、時間そのものの手触りや性質をデザインする実践。既存のタイムクラフティングの考え方を、自身の探究と余白の文脈で再解釈して用いている。",
    genesis:
      "2024年2月の「予定を埋めず余白を確保する取り組み」から始まり、2026年の再考を通じて FIVE や WHITE と結びつく時間観へと育った。",
    evolution: [
      "スケジュールに余白を空ける実践（2024.02）",
      "効率や成果のための休息にとどまらない「現在を味わう時間」への再考",
      "FIVE（人生選択）と WHITE（認知的余白）を繋ぐ実践枠組みへ",
    ],
    nuance:
      "既存の「タイムクラフティング」という語を独自文脈で解釈・実践しているものであり、独自の造語として主張するものではない。",
    inquiryPrompt:
      "今日のスケジュールを「効率」ではなく「どんな質感の時間を過ごしたいか」で組み替えるとしたら、どう変わりますか？",
    tags: ["時間観", "余白", "Savoring", "再解釈"],
    relatedIds: ["cognitive-white", "five", "digital-hermit"],
  },

  // =========================================================================
  // 認知・自己モデル (Cognition & Self)
  // =========================================================================
  {
    id: "mai",
    code: "LX-12",
    term: "MAI",
    englishTitle: "Meta Artificial Intelligence",
    japaneseTitle: "自己生成・更新する知能の比喩",
    reading: "マイ / エムエーアイ",
    category: "cognition",
    originType: "structural_metaphor",
    coinedAt: "2026.10",
    status: "published",
    oneLiner: "自らの知能を使って、自らの知能の働き方を構築・更新してきたという自己理解の比喩。",
    summary:
      "公式や答えを丸暗記するのではなく「自分の頭で再び導き出せるまで原理を掘る」学び方と、自分の思考の癖そのものを観察して組み替える再帰性（Meta）を、「自分で自分の知能を人工的に作ってきた（Meta AI）」という遊び心のある比喩で表したもの。",
    genesis:
      "2026年10月27日、AIに環境構築や再現可能な仕組みを作らせる議論のなかで、「完成品を持っていなくても原理が頭にあれば何度でも再生成できる」という自分の学び方との同型性に気づいて誕生。",
    evolution: [
      "幼少期からの「公式を覚えず、原理から導出する」学習習慣",
      "AIによる構造化・再構築との同型性の発見",
      "「自分で自分の知能を設計・更新する」遊び心ある比喩としての MAI の命名",
    ],
    nuance:
      "人間が機械学習モデルであるという文字通りの主張や、医学・心理学的な診断ではない。環境や他者の影響も受けながら、思考の原理を自ら更新し続ける姿勢の比喩。",
    inquiryPrompt:
      "いま暗記や手順どおりにこなしていることの中で、「そもそもどういう原理で成り立っているのか？」を自分の頭で再生成してみたいものは何ですか？",
    tags: ["メタ認知", "自己理解", "生成原理", "学び方"],
    relatedIds: ["self-update-rule", "c3", "t2w", "utb", "cross-chat-intelligence"],
    featured: true,
  },
  {
    id: "stable-core-plastic-edge",
    code: "LX-13",
    term: "Stable Core / Plastic Edge",
    englishTitle: "Core Stability & Peripheral Plasticity",
    japaneseTitle: "安定した核と可塑的な周縁",
    reading: "ステーブルコア・プラスチックエッジ",
    category: "cognition",
    originType: "creative_evolution",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "安定した核を守り、周辺で大胆に探索・変化するという構造。",
    summary:
      "すべてを固定すれば硬直し、すべてを不安定にすれば崩壊する。だからこそ、揺るがしてはいけない核（生活基盤、倫理、安全な境界）は強固に守りつつ、周縁（実験、仮説、表現、新しい試行）は柔らかく可塑的（Plastic）に保って大胆に変化させるという二層構造。",
    genesis:
      "2026年9月、キャリアの持続性・自己モデルの可塑性・AIシステムの安全境界を横断して考えるなかで、共通するアーキテクチャとして浮かび上がった。",
    evolution: [
      "Sustainability Gate による「守るべき土台」と「試す領域」の分離",
      "AIシステムにおける安全な実行境界と探索の広さへの応用",
      "人間の学習と変化を支える共通構造モデルとしての定着",
    ],
    nuance:
      "既存の語（Stable Core / Plastic Edge）の組み合わせを独自の横断モデルとして応用したもの。システム設計と個人の生き方では因果や責任のあり方が異なるため、安易な同一視はしない。",
    inquiryPrompt:
      "あなたの取り組みにおいて「絶対に守るべき Stable Core」と「もっと大胆に変えてよい Plastic Edge」の境界はどこにありますか？",
    tags: ["構造モデル", "可塑性", "安全境界", "設計思想"],
    relatedIds: [
      "sustainable-explorarity",
      "self-update-rule",
      "explorarity",
      "ai-square",
    ],
  },
  {
    id: "self-update-rule",
    code: "LX-14",
    term: "Self ≈ Update Rule",
    englishTitle: "Self as an Update Rule",
    japaneseTitle: "更新規則としての自己仮説",
    reading: "セルフ・イコール・アップデート・ルール",
    category: "cognition",
    originType: "structural_metaphor",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "自己とは固定した状態ではなく、自己を更新する法則に近いのではないかという仮説。",
    summary:
      "環境も役割も考えも日々変わっていくなかで、「変わらない自分」はどこにあるのか。それは固定されたプロフィール（State）ではなく、「現実を観測し、問い、試し、誤りを認めて選び直す」という更新規則（Update Rule）の連続性にあるのではないかという仮説。",
    genesis:
      "2026年9月25日の「選択しても変わっても自分であり続けるとは何か」という探究から生まれ、その後の非線形力学やダイナミカルシステムへの関心にも繋がった。",
    evolution: [
      "固定された自己像（State）への違和感",
      "「Self ≈ Update Rule」という中間表現の発見",
      "身体・関係・環境と更新則自体の変化も含む「Dynamic System」観への展開",
    ],
    nuance:
      "完成した人格定義ではなく、その時点での仮説。身体や環境・人間関係の変化によって更新則自体も変わり得るという前提を含めて、反例に開かれたモデルとして扱う。",
    inquiryPrompt:
      "ここ1年で大きく変わった意見の裏側で、ずっと変わらず繰り返しているあなたの「更新の癖」は何ですか？",
    tags: ["自己同一性", "仮説モデル", "更新規則", "ダイナミクス"],
    relatedIds: ["mai", "stable-core-plastic-edge", "t2w"],
  },
  {
    id: "cognitive-white",
    code: "LX-15",
    term: "認知的WHITE",
    englishTitle: "Cognitive WHITE",
    japaneseTitle: "情報と評価から解放された認知的余白",
    reading: "にんちてきホワイト",
    category: "cognition",
    originType: "creative_evolution",
    coinedAt: "2026.12",
    status: "published",
    oneLiner: "情報や評価で埋め尽くされない認知的余白。既存のWHITEからの拡張。",
    summary:
      "カレンダー上の空き時間だけでなく、頭の中が外部からの情報・SNSの視線・他者の評価基準で埋め尽くされない「認知的な余白」を確保すること。その余白は将来の生産性のためだけではなく、今この瞬間を味わい、自分自身の感覚を取り戻すために守られる。",
    genesis:
      "予定を埋めず休息やぼーっとする時間を確保する既存の実践「WHITE」を、AI・情報が溢れる時代の「認知空間の余白」へと拡張した。",
    evolution: [
      "時間管理としての WHITE（予定を入れない余白）の実践",
      "情報・評価・価値観のノイズから距離を置く「認知的WHITE」への拡張",
      "FIVE・Connectivity Autonomy との統合",
    ],
    nuance:
      "元の「WHITE」は既存の知見に由来する言葉であり、独自の造語としてではなく、それを認知面へ拡張した実践表現として扱う。",
    inquiryPrompt:
      "今あなたの頭の中で、他人の評価やタイムラインの音にかき消されてしまっている「静かな余白」はどこにありますか？",
    tags: ["余白", "認知", "集中", "マインドフルネス"],
    relatedIds: ["time-crafting", "connectivity-autonomy", "five", "digital-hermit"],
  },

  // =========================================================================
  // AI・技術・変革 (AI, Systems & Architecture)
  // =========================================================================
  {
    id: "ai-square",
    code: "LX-16",
    term: "AI Square（AI²）",
    englishTitle: "AI-to-AI / System Interface Architecture",
    japaneseTitle: "AI接続を前提とした設計思想",
    reading: "エーアイ・スクエア",
    category: "technology",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "AIとAI・システムの接続を前提にした設計思想。人間向けUIだけでなく、AIが理解し安全に実行できるインターフェースを設計する。",
    summary:
      "人間の操作画面（UI）だけを前提にシステムを作るのではなく、「AIが構造・制約・意味を誤解せずに読み取り、安全に提案・連携できる接続面」を最初から設計に組み込む思想。AI同士とシステムが意味を保ったまま繋がる基盤を目指す。",
    genesis:
      "2026年9月、複数のAIツールやデータシステムを連携させる設計を模索するなかで、「賢いモデルを1つ置く」こと以上に「境界と接続面をどう設計するか」が本質であると気づいたことから生まれた。",
    evolution: [
      "人間向けUI中心のシステムから、AI可読・AI接続前提の設計への転換",
      "安全境界・権限・検証を決定論的システム側に置く構造の整理",
      "UTB や Unified Knowledge State とのアーキテクチャ連携",
    ],
    nuance:
      "AIに無制限の実行権限を与える思想ではない。AIには解釈と提案を担わせ、実際の状態変更は安全な検証境界を通して行う役割分担が前提となる。",
    inquiryPrompt:
      "あなたが普段使っている道具や業務プロセスが「AIも隣で読めて、安全に手伝える形」になるとしたら、最初にどこを開きますか？",
    tags: ["AIアーキテクチャ", "インターフェース", "接続設計", "システム"],
    relatedIds: [
      "utb",
      "unified-knowledge-state",
      "cross-chat-intelligence",
      "stable-core-plastic-edge",
      "red-queen-smile",
    ],
    featured: true,
  },
  {
    id: "utb",
    code: "LX-17",
    term: "UTB",
    englishTitle: "Understand → Transform → Build",
    japaneseTitle: "意味を保つ変換パイプライン",
    reading: "ユーティービー",
    category: "technology",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "現実を理解し、意味を保って構造を変換し、実装可能な形にする方法論。",
    summary:
      "複雑な対象をいきなりコードや成果物に書き換えるのではなく、①文脈や意味を含めて「理解する（Understand）」、②人間のレビューや中間構造を挟みながら「変換する（Transform）」、③検証可能な形で「構築する（Build）」という3段階に分ける方法論。",
    genesis:
      "2026年9月、複雑なシステムやデータの変換課題を扱うなかで、「単なる文字列置換や一足飛びの変換では意味が抜け落ちる」という問題意識から抽象化された。",
    evolution: [
      "具体的なデータ・コード変換パイプラインからの構造抽出",
      "Understand → Transform → Build（UTB）の3段階モデル化",
      "AI活用・業務改革・組織設計にまたがる汎用方法論への昇華",
    ],
    nuance:
      "変換の正しさと人間の文脈理解の正しさは同じテストでは測れないため、段階ごとに人が意味を確認するポイントを残すことを重視する。",
    inquiryPrompt:
      "いきなり「作る（Build）」に飛びついて意味を取り落としそうなとき、一歩手前で「何を理解（Understand）してから変換（Transform）する」べきですか？",
    tags: ["方法論", "変換", "パイプライン", "構造化"],
    relatedIds: ["transformation-architect", "ai-square", "semantic-debt", "mai"],
  },
  {
    id: "transformation-architect",
    code: "LX-18",
    term: "Transformation Architect",
    englishTitle: "Architect of Meaning-Preserving Transformation",
    japaneseTitle: "構造変換アーキテクト",
    reading: "トランスフォーメーション・アーキテクト",
    category: "technology",
    originType: "reinterpretation",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "複雑な現実を理解して、意味を失わず実装可能な構造に変換する役割。",
    summary:
      "特定のツールや製品知識に閉じず、現場の曖昧で複雑な現実から「目的・制約・因果・意味」を掬い上げ、意味を損なわないままシステムや組織が実行できる構造へと橋渡しする役割定義。",
    genesis:
      "UTB の方法論を実践する主体としての自分の役割や強みを言語化する過程で、既存の職種名に新しい定義を与えた。",
    evolution: [
      "特定のツール移行・業務課題からの役割抽出",
      "「意味を失わずに実装構造へ変換する人」としての再定義",
    ],
    nuance:
      "既存の一般的な役職名と同じ表記を用いるが、ここでは「意味を保った変換（UTB）」を設計・媒介する役割としての独自定義として扱う。",
    inquiryPrompt:
      "あなたの周りの「現場のリアルな言葉」と「システムの構造」の間で、翻訳者がいなくて抜け落ちている意味は何ですか？",
    tags: ["役割定義", "アーキテクト", "翻訳", "橋渡し"],
    relatedIds: ["utb", "unified-knowledge-state", "semantic-debt"],
  },
  {
    id: "unified-knowledge-state",
    code: "LX-19",
    term: "Unified Knowledge State",
    englishTitle: "Projection-Ready Knowledge State",
    japaneseTitle: "統一知識状態",
    reading: "ユニファイド・ナレッジ・ステート",
    category: "technology",
    originType: "original_coinage",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "型、時間、由来、確信度、版を持つ統一された知識状態。Semantic Layer、Ontology、Knowledge Graphはその投影として扱う構想。",
    summary:
      "用途や表示形式ごとに別々の知識基盤をバラバラに増殖させるのではなく、時間・由来（Provenance）・確信度・バージョンを保持したひとつの柔軟な「知識の状態（State）」を持ち、オントロジーやナレッジグラフはそこからの投影（View / Projection）として切り出すアーキテクチャ構想。",
    genesis:
      "2026年9月、「Semantic Layer と Ontology と Knowledge Graph の3つで世界を整理しきれるのか？」という分類への素朴な疑問から発想された。",
    evolution: [
      "Semantic Layer / Ontology / Knowledge Graph の役割比較",
      "データ本体（State）と見え方（Projection / View）を分離する発想",
      "由来・確信度・複数仮説を保持できる知識状態モデルの構想",
    ],
    nuance:
      "すべてのデータを物理的に1か所へ強制統合するという意味ではなく、意味や確信度・履歴を失わずに複数の視点へ投影できる論理構造の仮説。",
    inquiryPrompt:
      "今あなたが管理しているドキュメントやデータは、「元の状態」と「見せるための形式」が混ざってメンテナンスが重くなっていませんか？",
    tags: ["知識表現", "データ設計", "Ontology", "Provenance"],
    relatedIds: ["semantic-debt", "ai-square", "transformation-architect", "cross-chat-intelligence"],
  },
  {
    id: "semantic-debt",
    code: "LX-20",
    term: "Semantic Debt",
    englishTitle: "Debt of Unpreserved Meaning",
    japaneseTitle: "意味の未保存による負債",
    reading: "セマンティック・デット",
    category: "technology",
    originType: "reinterpretation",
    coinedAt: "2026.09",
    status: "published",
    oneLiner: "データの意味を残さなかったことで将来に生じる負債。",
    summary:
      "数字や値だけを保存し、「それが何の条件で、誰のどの目的のために、どんな文脈で観測されたのか」というメタデータや由来を残さなかった結果、後から誰も正しく解釈できなくなる見えない負債。技術的負債（Technical Debt）の意味版。",
    genesis:
      "身近な記録データでさえ「数値だけでは後から解釈できない」と気づいたことから、組織やAI活用におけるデータ設計全般へと一般化された。",
    evolution: [
      "「Value だけでは観測にならない」という一次体験からの気づき",
      "一次記録（Raw）と AI/人の解釈（Inference）を分離する設計原則",
      "意味の欠落が将来コストになる現象としての「Semantic Debt」の整理",
    ],
    nuance:
      "既存のデータエンジニアリング分野でも類似の表現が使われる可能性を踏まえ、独自造語ではなく「意味と由来の保存」に焦点を当てた整理として扱う。",
    inquiryPrompt:
      "今日あなたが保存したデータやメモを1年後の自分やAIが読んだとき、「なぜこの数字・言葉なのか」を誤解なく読み取れるでしょうか？",
    tags: ["データ品質", "メタデータ", "技術的負債", "文脈"],
    relatedIds: ["unified-knowledge-state", "utb", "transformation-architect"],
  },
  {
    id: "cross-chat-intelligence",
    code: "LX-21",
    term: "Cross-Chat Intelligence",
    englishTitle: "Multi-Dialogue Knowledge Synthesis",
    japaneseTitle: "対話横断インテリジェンス",
    reading: "クロスチャット・インテリジェンス",
    category: "technology",
    originType: "original_coinage",
    coinedAt: "2026",
    status: "published",
    oneLiner: "複数のAIチャットを横断し、知識と探究の流れを統合する構想。",
    summary:
      "それぞれのAIとの会話スレッドの中に閉じ込められてしまいがちな一次観測や仮説の断片を、会話やツールの枠を越えて横断的に編み直し、ひとつの持続的な知の探索の流れとして統合する構想。この ISHIKEN LEXICON 自体もその実践のひとつ。",
    genesis:
      "異なるテーマや時期に交わした別々のAI対話のなかに、実は同じ思考の軸や仮説の種が何度も現れていることに気づいた経験から構想された。",
    evolution: [
      "単発スレッドに蓄積する思考ログの断片化への課題感",
      "別テーマの対話から共通の生成規則・概念を抽出する実践",
      "知識辞典（LEXICON）や構造マップ（ATLAS）との接続",
    ],
    nuance:
      "自動化された単一の完成システムではなく、人間の編集とAIの横断読解を組み合わせた探究手法・構想として育てている段階。",
    inquiryPrompt:
      "先週まったく別の文脈で考えたアイデアと、今日考えている課題が、どこかで1本の線で繋がっているとしたら何が見えますか？",
    tags: ["AI協働", "ナレッジ統合", "対話", "R&D"],
    relatedIds: ["ai-square", "unified-knowledge-state", "mai"],
  },
  {
    "id": "kotarlogy",
    "code": "LX-22",
    "term": "Kotarlogy",
    "englishTitle": "Epistemic Confidence Without Commensurate Knowledge Gain",
    "japaneseTitle": "知識の増加に見合わない確信の増幅",
    "reading": "コタロジー",
    "category": "cognition",
    "originType": "original_coinage",
    "coinedAt": "2026.12",
    "status": "published",
    "oneLiner": "説明・引用・言い換えが増えても、実質的な知識が同じだけ増えず、理解感や確信だけが強まる現象を捉える仮説概念。",
    "summary": "情報の豊富さと知識の増加は同じではない。AIが生成した情報を別のAIが評価・引用・再生成する過程で、独立した観測や検証が増えないまま確信が増幅される可能性を Systemic Kotarlogy と呼ぶ。確信とその根拠の乖離は Kotarlogy Gap として探究する。",
    "genesis": "2026年12月2日、Grok OriginとGitHubの競争から、AIへの営業（Business to Agent）とAIの情報選択へ議論が展開。AIに評価されやすい文章をAIが生成する循環に違和感を覚え、以前の小泉構文・理解の錯覚の探究と接続した。Tautologyをもじる遊びからKotarlogyと命名。",
    "evolution": [
      "小泉構文の探究：説明された感覚と実際の理解を区別する",
      "AIへの営業：情報の関連性・根拠・実行可能性が選択を左右する可能性",
      "Systemic Kotarlogy：情報生成と評価の循環による社会的な確信の増幅仮説",
      "Touch then Watch：独立した観測・反証・由来の確認によって循環を現実に開く"
    ],
    "nuance": "確立された学術理論ではなく、対話から生まれた未検証の仮説。論理学のTautology、AI–AI Bias、Goodhartの法則、理解の錯覚とは区別する。AI生成や引用自体を否定せず、新しい推論や実験が知識を増やす可能性も認める。第一法則：Kotarlogyを研究する者は、自らの研究がKotarlogyになっていないか検証しなければならない。",
    "inquiryPrompt": "その説明を読む前と後で、何が新しく分かった？ 根拠は独立している？ 反証できる？",
    "tags": [
      "認識論",
      "AI–AI Bias",
      "理解の錯覚",
      "B2A",
      "情報循環",
      "反証可能性"
    ],
    "relatedIds": [
      "t2w",
      "mai",
      "unified-knowledge-state",
      "semantic-debt",
      "ai-square"
    ]
  },
  {
    "id": "cross-layer-thinking",
    "code": "LX-23",
    "term": "Cross-layer Thinking (CLT)",
    "englishTitle": "Cross-layer Thinking",
    "japaneseTitle": "階層横断思考",
    "reading": "クロスレイヤー・シンキング",
    "category": "technology",
    "originType": "reinterpretation",
    "coinedAt": "2026.12.09",
    "status": "published",
    "oneLiner": "経営・事業・現場・技術の階層を双方向に往復し、戦略と実装を一貫させ、実践から戦略を更新する思考様式。",
    "summary": "異なる抽象度や組織階層を双方向に往復し、それぞれの目的・制約・因果関係を理解することで、戦略から実装までの一貫性を形成するとともに、実践から得られた知識によって上位の戦略や前提を更新する。複数分野の知識を融合して新たな価値を生むFMP（Fusioning Multipotentialite）の横方向の発想と、抽象と具体を往復する縦方向の発想は相補的である。",
    "genesis": "2026年12月9日、技術・現場・経営の話が分断されることへの違和感から、AIドリブンな組織変革にはそれらを一気通貫で接続する思考が必要だと考え、対話の中で命名した。",
    "evolution": [
      "技術・現場・経営の個別最適への違和感",
      "FMPとの接続：分野横断の融合と階層横断の翻訳",
      "経営目的から業務・意味・データ・実装への落とし込みと、その逆向きの検証",
      "AIを活用した組織学習：実践結果による戦略更新"
    ],
    "nuance": "すべての専門性を一人で持つことや、トップダウンの徹底を意味しない。役割間の翻訳、実測、反証、権限、責任、インセンティブの整合が必要。AIは翻訳の負担を下げ得るが、目的や価値の正しさを保証しない。既存の類似表現の世界初を主張せず、独自の意味づけとして扱う。",
    "inquiryPrompt": "その経営目標は、現場のどの行動・データ・技術に結びつく？ 現場の観測が前提を否定したら、経営判断をどう更新する？",
    "tags": [
      "組織変革",
      "抽象と具体",
      "経営",
      "AI協働",
      "フィードバック",
      "FMP"
    ],
    "relatedIds": [
      "utb",
      "transformation-architect",
      "unified-knowledge-state",
      "t2w",
      "kotarlogy"
    ],
    "featured": true
  },
];
