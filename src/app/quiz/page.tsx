"use client";

import { useEffect, useMemo, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import { questions, scoreToCode, Answers } from "@/lib/quiz";
import { useRouter } from "next/navigation";

export default function QuizPage() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(Array(questions.length).fill(null));
  const router = useRouter();

  const current = useMemo(() => questions[index], [index]);
  const total = questions.length;

  const handleAnswer = (value: number) => {
    const next = answers.slice();
    next[index] = value;
    setAnswers(next);
    if (index < total - 1) {
      setIndex(index + 1);
    } else {
      const code = scoreToCode(next);
      console.log("Generated code:", code);
      router.push(`/result/${code}`);
    }
  };

  const onBack = () => {
    if (index > 0) setIndex(index - 1);
  };

  const onRestart = () => {
    setAnswers(Array(questions.length).fill(null));
    setIndex(0);
    if (typeof window !== "undefined") {
      localStorage.removeItem("quizAnswersV1");
      localStorage.removeItem("quizIndexV1");
    }
  };

  // 回答・進行状況の保存/復元
  useEffect(() => {
    try {
      const a = localStorage.getItem("quizAnswersV1");
      const i = localStorage.getItem("quizIndexV1");
      if (a) {
        const parsed = JSON.parse(a) as Answers;
        if (Array.isArray(parsed) && parsed.length === questions.length) {
          setAnswers(parsed);
        }
      }
      if (i) {
        const n = Number(i);
        if (!Number.isNaN(n) && n >= 0 && n < questions.length) {
          setIndex(n);
        }
      }
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("quizAnswersV1", JSON.stringify(answers));
      localStorage.setItem("quizIndexV1", String(index));
    } catch {
      // ignore
    }
  }, [answers, index]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="sticky top-[56px] z-10 bg-white/70 pb-4 backdrop-blur-sm dark:bg-black/40">
        <h1 className="pt-2 text-xl font-bold">お笑いタイプ診断</h1>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          直感でお答えください。全{total}問、所要時間は約2分です。
        </p>
        <div className="mt-3">
          <ProgressBar current={index} total={total} />
        </div>
      </div>

      <div className="mt-6">
        <QuestionCard
          text={current.text}
          selected={answers[index]}
          onAnswer={handleAnswer}
        />
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={onBack}
          disabled={index === 0}
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm disabled:opacity-50 dark:border-zinc-700"
        >
          戻る
        </button>
        <button
          onClick={onRestart}
          className="text-xs text-zinc-500 hover:underline"
        >
          最初からやり直す
        </button>
      </div>
    </div>
  );
}
