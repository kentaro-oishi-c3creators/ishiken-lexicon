"use client";

import React from "react";
import { Moon, Sun, ShieldCheck, Search, Sparkles } from "lucide-react";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onRandomPick: () => void;
  onOpenCuration: () => void;
  publishedCount: number;
  pendingCount: number;
  reviewPreviewEnabled: boolean;
}

export function C3CubeMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 4L34 12V28L20 36L6 28V12L20 4Z"
        className="fill-slate-900 dark:fill-slate-100"
      />
      <path
        d="M20 4L34 12L20 20L6 12L20 4Z"
        className="fill-sky-400/90 dark:fill-sky-400"
      />
      <path
        d="M20 20L34 12V28L20 36V20Z"
        className="fill-slate-700 dark:fill-slate-300"
      />
      <path
        d="M6 12L20 20V36L6 28V12Z"
        className="fill-slate-900 dark:fill-slate-400"
      />
      <circle
        cx="20"
        cy="12"
        r="2.2"
        className="fill-amber-300 dark:fill-slate-950"
      />
    </svg>
  );
}

export function Header({
  theme,
  onToggleTheme,
  onOpenSearch,
  onRandomPick,
  onOpenCuration,
  publishedCount,
  pendingCount,
  reviewPreviewEnabled,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex min-w-0 flex-1 items-center gap-2.5 focus:outline-none sm:flex-initial sm:gap-3"
        >
          <div className="shrink-0 transition-transform duration-300 group-hover:rotate-12">
            <C3CubeMark className="h-8 w-8 sm:h-9 sm:w-9" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-mono-code text-xs font-semibold tracking-tight text-slate-900 dark:text-white sm:text-base">
                ISHIKEN LEXICON
              </span>
              <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono-code text-[10px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 sm:inline-block">
                v1.0
              </span>
            </div>
            <p className="truncate font-mono-code text-[10px] tracking-wide text-slate-500 dark:text-slate-400 sm:text-[11px]">
              <span className="sm:hidden">by C³ Creators</span>
              <span className="hidden sm:inline">
                by C³ Creators · Childlike × Creative × Clever
              </span>
            </p>
          </div>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav
          aria-label="メインナビゲーション"
          className="hidden items-center gap-1 lg:flex"
        >
          <a
            href="#gallery"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
          >
            概念ギャラリー
          </a>
          <a
            href="#constellation"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
          >
            つながりの星座
          </a>
          <a
            href="#serendipity"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
          >
            偶然の出会い
          </a>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white sm:px-3"
            title="概念を検索 (/)"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">検索</span>
            <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono-code text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-800 sm:inline">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onRandomPick}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            title="ランダムに1つの概念と出会う"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden md:inline">T2W</span>
            <span>出会う</span>
          </button>

          <button
            type="button"
            onClick={onOpenCuration}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition ${
              reviewPreviewEnabled
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
            }`}
            title="公開対象と公開前確認リストを確認する"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {reviewPreviewEnabled
                ? `確認プレビュー中 (+${pendingCount})`
                : `公開 ${publishedCount} / 保留 ${pendingCount}`}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "light"
                ? "ダークモードへ切り替え"
                : "ライトモードへ切り替え"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-300" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
