export default function Home() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-zinc-50 to-white dark:from-black dark:to-zinc-950">
      <div className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            無料 お笑いタイプ診断16
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 text-base sm:text-lg">
            直感で答えるだけ。あなたの笑いの強みが、4つの軸×16タイプでわかります。
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="/quiz"
              className="inline-flex items-center rounded-full bg-black px-6 py-3 text-white text-base font-medium shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              診断をはじめる（約2分）
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 text-sm text-zinc-600 dark:text-zinc-300">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            ・スマホでサクサク
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            ・全16タイプの結果
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            ・結果は保存＆共有OK
          </div>
        </div>
      </div>
    </section>
  );
}
