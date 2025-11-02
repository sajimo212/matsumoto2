"use client";

type Props = {
  text: string;
  onAnswer: (value: number) => void; // -2, -1, 0, 1, 2
  selected?: number | null;
};

const OPTIONS: { label: string; value: number }[] = [
  { label: "全くそう思わない", value: -2 },
  { label: "あまりそう思わない", value: -1 },
  { label: "どちらともいえない", value: 0 },
  { label: "ややそう思う", value: 1 },
  { label: "とてもそう思う", value: 2 },
];

export default function QuestionCard({ text, onAnswer, selected }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-base font-medium leading-relaxed">{text}</p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            onClick={() => onAnswer(o.value)}
            className={`rounded-full border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-black/30 dark:focus:ring-white/40 ${
              selected === o.value
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-zinc-300 hover:border-black/50 dark:border-zinc-700 dark:hover:border-white/60"
            }`}
            aria-pressed={selected === o.value}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
