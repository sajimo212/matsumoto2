export type AxisKey = "A1" | "A2" | "A3" | "A4";

export type Question = {
  id: number;
  text: string;
  axis: AxisKey;
  direction: 1 | -1; // +が第1極、-が第2極に寄与
};

// 4軸: 即興(I) / 計画(P), 言葉(W) / 身体(M), 共感(E) / 風刺(S), 協調(C) / ソロ(O)
export const AxisLetters = {
  A1: ["I", "P"],
  A2: ["W", "M"],
  A3: ["E", "S"],
  A4: ["C", "O"],
} as const;

export const AxisLabels = {
  I: "即興",
  P: "計画",
  W: "言葉",
  M: "身体",
  E: "共感",
  S: "風刺",
  C: "協調",
  O: "ソロ",
} as const;

export const questions: Question[] = [
  // 軸1: 即興 vs 計画
  { id: 1, text: "即興で笑いを作るのが得意だ。", axis: "A1", direction: 1 },
  { id: 2, text: "計画的にネタを作り込むのが得意だ。", axis: "A1", direction: -1 },

  // 軸2: 言葉 vs 身体
  { id: 3, text: "言葉のセンスで笑わせるのが得意だ。", axis: "A2", direction: 1 },
  { id: 4, text: "身体を使った表現で笑わせるのが得意だ。", axis: "A2", direction: -1 },

  // 軸3: 共感 vs 風刺
  { id: 5, text: "共感できるネタを作るのが得意だ。", axis: "A3", direction: 1 },
  { id: 6, text: "社会を風刺するネタを作るのが得意だ。", axis: "A3", direction: -1 },

  // 軸4: 協調 vs ソロ
  { id: 7, text: "コンビやグループでの掛け合いが得意だ。", axis: "A4", direction: 1 },
  { id: 8, text: "ピンで一人語りをするのが得意だ。", axis: "A4", direction: -1 },
];

export type Answers = (number | null)[]; // -2..2 or null

export function scoreToCode(answers: Answers): string {
  const sums: Record<AxisKey, number> = { A1: 0, A2: 0, A3: 0, A4: 0 };
  questions.forEach((q, idx) => {
    const v = answers[idx] ?? 0;
    sums[q.axis] += v * q.direction; // 方向に応じて加点
  });

  const code = (Object.keys(sums) as AxisKey[])
    .map((k) => {
      const [pos, neg] = AxisLetters[k];
      return sums[k] >= 0 ? pos : neg;
    })
    .join("");

  return code; // 例: MSIE
}
