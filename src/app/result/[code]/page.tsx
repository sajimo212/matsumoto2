import { getTypeDetail, allTypes } from "@/lib/results";
import { AxisLabels } from "@/lib/quiz";
import type { Metadata } from "next";
import ShareButtons from "@/components/ShareButtons";
import { notFound } from "next/navigation";

type Props = {
  params?: { code: string };
};

export async function generateMetadata({ params }: { params: Promise<{ code?: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  if (!resolvedParams || !resolvedParams.code) {
    console.error("Params or code is undefined or empty:", resolvedParams);
    notFound();
  }

  const { code } = resolvedParams;
  const detail = getTypeDetail(code.toUpperCase());
  if (!detail) return { title: "結果が見つかりません" };
  return {
    title: `${detail.name}（${detail.code}） | お笑いタイプ診断16`,
    description: detail.summary,
    openGraph: { title: `${detail.name}（${detail.code}）`, description: detail.summary },
    twitter: { title: `${detail.name}（${detail.code}）`, description: detail.summary },
  };
}

export default async function ResultPage({ params }: { params: Promise<{ code?: string }> }) {
  const resolvedParams = await params;
  if (!resolvedParams || !resolvedParams.code) {
    console.error("Params or code is undefined or empty:", resolvedParams);
    notFound();
  }

  const { code: rawCode } = resolvedParams;
  const code = rawCode.toUpperCase();
  console.log("Processed code:", code);

  const detail = getTypeDetail(code);
  console.log("Detail fetched:", detail);

  if (!detail) {
    console.error(`No result found for code: ${code}`);
    notFound();
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <p className="text-xs text-zinc-500">あなたの好きなタイプ</p>
      <h1 className="mt-1 text-3xl font-extrabold">
        {detail.name} <span className="text-zinc-400 text-lg align-middle">{detail.code}</span>
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-300">{detail.summary}</p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">魅力</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-zinc-700 dark:text-zinc-300">
          {detail.strengths.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">楽しみ方のコツ</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-zinc-700 dark:text-zinc-300">
          {detail.tips.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <ShareButtons text={`私の好きなお笑いタイプは「${detail.name}（${detail.code}）」。`} />
        <a
          href="/quiz"
          className="rounded-full bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
        >
          もう一度診断
        </a>
      </div>
    </div>
  );
}
