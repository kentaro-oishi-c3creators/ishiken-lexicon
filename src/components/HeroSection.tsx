"use client";

import React from "react";
import { ArrowDownRight, Compass, Network, Sparkles } from "lucide-react";

interface HeroSectionProps {
  publishedCount: number;
  categoryCount: number;
  onRandomPick: () => void;
}

export function HeroSection({
  publishedCount,
  categoryCount,
  onRandomPick,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950"
    >
      {/* Subtle architectural dot background */}
      <div className="bg-gallery-grid pointer-events-none absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl dark:bg-sky-900/20" />
      <div className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl dark:bg-amber-900/15" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/90 px-3.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              <span className="font-mono-code tracking-wider">
                KEEP TOUCHING CHILDLIKE
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.15]">
              好奇心から生まれた
              <br />
              <span className="font-display-serif italic font-medium text-sky-700 dark:text-sky-400">
                Living Concepts
              </span>{" "}
              の展示室。
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              ここは完成した学術理論を主張する場所ではなく、人生哲学・認知・AI技術・創造の探究から生まれた言葉たちを育てていくギャラリー兼、概念辞典です。
              <span className="mt-2 block text-sm text-slate-500 dark:text-slate-400">
                独自の命名と既存概念の独自解釈を区別し、発祥と変遷のストーリーごと展示しています。
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <Compass className="h-4 w-4" />
                辞典をめくる
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onRandomPick}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-sky-400 hover:bg-sky-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:bg-slate-800"
              >
                <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                ランダムに1語と出会う
              </button>

              <a
                href="#constellation"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <Network className="h-4 w-4" />
                星座マップを見る
              </a>
            </div>
          </div>

          {/* Right exhibition plaque: Atlas vs Lexicon & Living Stats */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/75 p-6 shadow-xs backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/75">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <span className="font-mono-code text-[11px] font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                  Exhibition Scope
                </span>
                <span className="font-mono-code text-[11px] text-sky-700 dark:text-sky-400">
                  C³ CREATORS ARCHIVE
                </span>
              </div>

              {/* Atlas vs Lexicon visual relation */}
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-semibold text-slate-500 dark:text-slate-400">
                      ISHIKEN OS ATLAS
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      自己理解の構造マップ
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    自分が世界をどう観測し、試し、更新するかの自己OS。
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 font-mono-code text-[10px] font-medium text-sky-700 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-300">
                    領域を横断して言葉へ定着 ↓
                  </div>
                </div>

                <div className="rounded-xl border-2 border-sky-500/40 bg-white p-3.5 shadow-xs dark:border-sky-500/40 dark:bg-slate-950">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-bold text-slate-900 dark:text-white">
                      ISHIKEN LEXICON
                    </span>
                    <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
                      本サイト · 領域横断の展示場
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    人生哲学・認知・AI・技術・創造から生まれた言葉を育て、繋ぐ生きた辞典。
                  </p>
                </div>
              </div>

              {/* Compact Metrics */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white py-3 text-center dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/60">
                <div>
                  <div className="font-mono-code text-xl font-bold text-slate-900 dark:text-white">
                    {publishedCount}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    展示中の概念
                  </div>
                </div>
                <div>
                  <div className="font-mono-code text-xl font-bold text-slate-900 dark:text-white">
                    {categoryCount}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    横断領域
                  </div>
                </div>
                <div>
                  <div className="font-mono-code text-xl font-bold text-sky-600 dark:text-sky-400">
                    ∞
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    更新・成長中
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
