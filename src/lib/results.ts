export type TypeDetail = {
  code: string; // 例: IWEC
  name: string; // タイプ名
  summary: string; // 一行説明
  strengths: string[];
  tips: string[];
};

// 16タイプをざっくり命名（オリジナル）
const dict: Record<string, TypeDetail> = {
  IWEC: {
    code: "IWEC",
    name: "テンポの達人",
    summary: "テンポの良い掛け合いが得意な芸風",
    strengths: [
      "テンポの良い掛け合い",
      "観客を巻き込む力",
      "安定したパフォーマンス",
    ],
    tips: ["新しいボケのパターンを研究", "観客とのインタラクションを増やす"],
  },
  IWEO: {
    code: "IWEO",
    name: "シュールな世界観",
    summary: "独特な世界観で観客を引き込む芸風",
    strengths: ["独特な発想", "観客を引き込む力", "一貫したテーマ"],
    tips: ["観客の反応を分析", "シュールさと分かりやすさのバランスを取る"],
  },
  IWSC: {
    code: "IWSC",
    name: "シニカルファシリ",
    summary: "即興×言葉×風刺×協調 — 軽妙な皮肉で全体を締める",
    strengths: ["観察眼", "まとめの一言", "空気を壊しすぎない皮肉"],
    tips: ["刺しすぎ注意", "優しい入口を用意"],
  },
  IWSO: {
    code: "IWSO",
    name: "鋭利なスナイパー",
    summary: "即興×言葉×風刺×ソロ — 一撃で場をさらう名ツッコミ",
    strengths: ["反射神経", "言葉のパンチ", "観点の独自性"],
    tips: ["連発しすぎず緩急を", "相手を尊重する配慮"],
  },

  IMEC: {
    code: "IMEC",
    name: "ボディラボ",
    summary: "即興×身体×共感×協調 — 身振りと間で“あるある”を増幅",
    strengths: ["表情・間", "相方を活かす所作", "空気づくり"],
    tips: ["言葉のキメも1つ用意", "動線をシンプルに"],
  },
  IMEO: {
    code: "IMEO",
    name: "フィジカルソロ",
    summary: "即興×身体×共感×ソロ — 動きの可笑しみで押し切る",
    strengths: ["身体の説得力", "空間の使い方", "テンポ"],
    tips: ["言葉のフックを作る", "カメラ映えの工夫"],
  },
  IMSC: {
    code: "IMSC",
    name: "アブスト観察",
    summary: "即興×身体×風刺×協調 — 不条理を身体で翻訳",
    strengths: ["意外性", "チームでの広がり", "視覚情報の強さ"],
    tips: ["過度な難解さを避ける", "言葉の補助線を少し"],
  },
  IMSO: {
    code: "IMSO",
    name: "カオスピン芸",
    summary: "即興×身体×風刺×ソロ — カオスを操る独壇場",
    strengths: ["瞬間の熱量", "記憶に残る絵", "単独でも成立"],
    tips: ["出し入れのコントロール", "終わり方の美しさ"]
  },

  PWEC: {
    code: "PWEC",
    name: "構成作家肌",
    summary: "計画×言葉×共感×協調 — 台本力と温度感で場を包む",
    strengths: ["構成・伏線", "言葉の温度", "相手に寄り添う"],
    tips: ["即興の余白を残す", "想定外に強くなる訓練"],
  },
  PWEO: {
    code: "PWEO",
    name: "ストーリーテラー",
    summary: "計画×言葉×共感×ソロ — 1人語りの名手",
    strengths: ["語り口", "構成の美しさ", "余韻"],
    tips: ["短く刺す技も持つ", "間延びに注意"],
  },
  PWSC: {
    code: "PWSC",
    name: "論客サポート",
    summary: "計画×言葉×風刺×協調 — 論理の舞台監督",
    strengths: ["説得力", "整理整頓", "全体最適"],
    tips: ["遊び心を混ぜる", "攻撃性の緩和"],
  },
  PWSO: {
    code: "PWSO",
    name: "批評ボケ",
    summary: "計画×言葉×風刺×ソロ — 言葉で世界を切り抜く",
    strengths: ["比喩・例え", "言葉の彫刻", "知的ユーモア"],
    tips: ["温度の調整", "親しみの導入"]
  },

  PMEC: {
    code: "PMEC",
    name: "ネタ職人（演出）",
    summary: "計画×身体×共感×協調 — 所作と段取りの職人芸",
    strengths: ["丁寧な演出", "安心感", "コンビの連携"],
    tips: ["即興の遊びを入れる", "簡素でも映える設計"],
  },
  PMEO: {
    code: "PMEO",
    name: "ピンコント職人",
    summary: "計画×身体×共感×ソロ — 身体表現で世界観を作る",
    strengths: ["反復・変化", "小道具の活用", "世界観の維持"],
    tips: ["台詞のキメを用意", "無音の活かし方"]
  },
  PMSC: {
    code: "PMSC",
    name: "ビジュアル発明家",
    summary: "計画×身体×風刺×協調 — 絵で“意味”を語る",
    strengths: ["コンセプト設計", "チームでの再現性", "視覚的メタファー"],
    tips: ["説明過多を避ける", "遊びの余白を残す"],
  },
  PMSO: {
    code: "PMSO",
    name: "寡黙な奇術師",
    summary: "計画×身体×風刺×ソロ — 緻密な違和感で沸かす",
    strengths: ["一貫性", "ミニマル", "静かな熱量"],
    tips: ["ラストのカタルシス", "親しみの導線"]
  },

  MSIP: {
    code: "MSIP",
    name: "多才な即興派",
    summary: "身体表現と即興力で観客を魅了するタイプ",
    strengths: [
      "身体を使った表現力",
      "即興での対応力",
      "多様なスタイルへの適応力",
    ],
    tips: ["即興の練習を重ねる", "観客の反応を活かす工夫をする"],
  },
  NSIN: {
    code: "NSIN",
    name: "シュールな即興派",
    summary: "シュールな笑いと即興力で観客を魅了するタイプ",
    strengths: [
      "独特な発想",
      "即興での対応力",
      "観客を引き込む力",
    ],
    tips: [
      "シュールさを活かした即興練習",
      "観客の反応を分析して改善",
    ],
  },
};

export function getTypeDetail(code: string): TypeDetail | null {
  return dict[code] ?? null;
}

export function allTypes(): TypeDetail[] {
  return Object.values(dict);
}
