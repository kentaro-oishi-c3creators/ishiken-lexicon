"use client";

import React, { useState } from "react";
import { ArrowUpRight, Dices, FlaskConical, Shuffle, Sparkles } from "lucide-react";
import { CATEGORY_META, type ConceptEntry } from "@/data/concepts";

interface SerendipityLabProps {
  concepts: ConceptEntry[];
  onSelectConcept: (concept: ConceptEntry) => void;
}

function pickRandomIndex(length: number, excludeIndex?: number): number {
  if (length <= 1) return 0;
  let next = Math.floor(Math.random() * length);
  if (excludeIndex !== undefined && next === excludeIndex) {
    next = (next + 1 + Math.floor(Math.random() * (length - 1))) % length;
  }
  return next;
}

export function SerendipityLab({
  concepts,
  onSelectConcept,
}: SerendipityLabProps) {
  const [singleIndex, setSingleIndex] = useState<number>(0);
  const [fusionPair, setFusionPair] = useState<[number, number]>(() => [
    0,
    Math.min(15, Math.max(0, concepts.length - 1)),
  ]);
  const [pulseKey, setPulseKey] = useState(0);

  if (concepts.length === 0) return null;

  const singleConcept = concepts[singleIndex % concepts.length];
  const leftConcept = concepts[fusionPair[0] % concepts.length];
  const rightConcept = concepts[fusionPair[1] % concepts.length];

  const handleDrawSingle = () => {
    setSingleIndex((prev) => pickRandomIndex(concepts.length, prev));
    setPulseKey((k) => k + 1);
  };

  const handleShuffleFusion = () => {
    const first = pickRandomIndex(concepts.length, fusionPair[0]);
    const second = pickRandomIndex(concepts.length, first);
    setFusionPair([first, second]);
    setPulseKey((k) => k + 1);
  };

  return (
    <section
      id="serendipity"
      className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Touch then Watch Single Random Encounter */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 sm:p-7 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                <Dices className="h-3.5 w-3.5" />
                Touch then Watch
              </span>
              <span className="font-mono-code text-[11px] text-slate-400">
                RANDOM ENCOUNTER
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              偶然の1語に触れてみる
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              考えすぎずに、まずはランダムに1つの言葉を引いて反応を観察する小さな遊び場。
            </p>

            {/* Specimen Reveal Box */}
            <div
              key={`single-${pulseKey}-${singleConcept.id}`}
              className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/75 p-5 transition-all dark:border-slate-800 dark:bg-slate-950/70"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-semibold text-slate-400">
                  {singleConcept.code}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    CATEGORY_META[singleConcept.category].badgeClass
                  }`}
                >
                  {CATEGORY_META[singleConcept.category].label}
                </span>
              </div>

              <h4 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                {singleConcept.term}
              </h4>
              <p className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                {singleConcept.englishTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {singleConcept.oneLiner}
              </p>
              <div className="mt-4 rounded-xl border border-sky-200/70 bg-sky-50/60 p-3 text-xs leading-relaxed text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-200">
                <span className="font-semibold">今日の問い：</span>
                {singleConcept.inquiryPrompt}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDrawSingle}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-sky-400 hover:bg-sky-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500"
            >
              <Shuffle className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              別の言葉をひく
            </button>
            <button
              type="button"
              onClick={() => onSelectConcept(singleConcept)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
            >
              詳細を見る
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right: Concept Fusion Generator */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 sm:p-7 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-400">
                <FlaskConical className="h-3.5 w-3.5" />
                Concept Fusion
              </span>
              <span className="font-mono-code text-[11px] text-slate-400">
                CREATIVE COMBINATION
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              2つの概念を掛け合わせる
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              離れた領域の言葉同士を隣に並べてみると、思わぬ「新しい問い」やアイデアの種が顔を出します。
            </p>

            {/* Two Cards Paired */}
            <div
              key={`fusion-${pulseKey}-${leftConcept.id}-${rightConcept.id}`}
              className="mt-5 grid gap-3 sm:grid-cols-2"
            >
              {[leftConcept, rightConcept].map((item, idx) => (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectConcept(item)}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/75 p-4 text-left transition hover:border-amber-400 hover:bg-white dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-amber-600 dark:hover:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] font-semibold text-slate-400">
                      {idx === 0 ? "ELEMENT A" : "ELEMENT B"} · {item.code}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition group-hover:text-amber-600" />
                  </div>
                  <div className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    {item.term}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.oneLiner}
                  </p>
                </button>
              ))}
            </div>

            {/* Synthesized Creative Question */}
            <div className="mt-4 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
              <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                FUSION PROMPT
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                もし{" "}
                <strong className="font-semibold text-slate-950 dark:text-white">
                  「{leftConcept.term}」
                </strong>{" "}
                のレンズを通して{" "}
                <strong className="font-semibold text-slate-950 dark:text-white">
                  「{rightConcept.term}」
                </strong>{" "}
                を実践するとしたら、明日試せるいちばん小さな実験は何だろう？
              </p>
            </div>
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={handleShuffleFusion}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-900 transition hover:bg-amber-500/25 dark:bg-amber-400/15 dark:text-amber-200 dark:hover:bg-amber-400/25"
            >
              <Shuffle className="h-4 w-4" />
              新しい組み合わせをシャッフルする
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
