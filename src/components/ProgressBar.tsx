"use client";

type Props = {
  current: number; // 0-indexed
  total: number;
};

export default function ProgressBar({ current, total }: Props) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <span>
          質問 {current + 1} / {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full bg-black transition-all dark:bg-white"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
