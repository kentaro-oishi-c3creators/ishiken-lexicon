"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  GitBranch,
  Lightbulb,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATEGORY_META,
  ORIGIN_META,
  type ConceptEntry,
} from "@/data/concepts";

interface ConceptDetailModalProps {
  concept: ConceptEntry | null;
  allVisibleConcepts: ConceptEntry[];
  onClose: () => void;
  onSelectConcept: (concept: ConceptEntry) => void;
}

export function ConceptDetailModal({
  concept,
  allVisibleConcepts,
  onClose,
  onSelectConcept,
}: ConceptDetailModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copied = concept !== null && copiedId === concept.id;

  useEffect(() => {
    if (!concept) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        const idx = allVisibleConcepts.findIndex((c) => c.id === concept.id);
        if (idx >= 0) {
          const next =
            allVisibleConcepts[(idx + 1) % allVisibleConcepts.length];
          if (next) onSelectConcept(next);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = allVisibleConcepts.findIndex((c) => c.id === concept.id);
        if (idx >= 0) {
          const prev =
            allVisibleConcepts[
              (idx - 1 + allVisibleConcepts.length) % allVisibleConcepts.length
            ];
          if (prev) onSelectConcept(prev);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [concept, allVisibleConcepts, onClose, onSelectConcept]);

  if (!concept) return null;

  const cat = CATEGORY_META[concept.category];
  const origin = ORIGIN_META[concept.originType];
  const currentIndex = allVisibleConcepts.findIndex((c) => c.id === concept.id);
  const prevConcept =
    currentIndex >= 0
      ? allVisibleConcepts[
          (currentIndex - 1 + allVisibleConcepts.length) %
            allVisibleConcepts.length
        ]
      : null;
  const nextConcept =
    currentIndex >= 0
      ? allVisibleConcepts[(currentIndex + 1) % allVisibleConcepts.length]
      : null;

  const relatedConcepts = concept.relatedIds
    .map((id) => allVisibleConcepts.find((c) => c.id === id))
    .filter((c): c is ConceptEntry => Boolean(c));

  const handleCopyCitation = async () => {
    const currentId = concept.id;
    const shareText = `${concept.term}（${concept.englishTitle}）\n${concept.oneLiner}\n— ISHIKEN LEXICON by C³ Creators`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedId(currentId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === currentId ? null : prev));
      }, 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="concept-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-code text-xs font-bold text-slate-500 dark:text-slate-400">
              {concept.code}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${cat.badgeClass}`}
            >
              {cat.label}
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {origin.label}
            </span>
            <span className="font-mono-code text-[11px] text-slate-400">
              {concept.coinedAt}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {prevConcept && (
              <button
                type="button"
                onClick={() => onSelectConcept(prevConcept)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                title={`前の概念: ${prevConcept.term}`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
            {nextConcept && (
              <button
                type="button"
                onClick={() => onSelectConcept(nextConcept)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                title={`次の概念: ${nextConcept.term}`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="閉じる"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {concept.status === "pending_review" && (
            <div className="mb-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
              <strong className="font-semibold">
                ⚠ 公開前確認候補（プレビュー表示中）：
              </strong>
              {concept.reviewNote}
            </div>
          )}

          {/* Titles */}
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <h2
                id="concept-modal-title"
                className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
              >
                {concept.term}
              </h2>
              {concept.reading && (
                <span className="font-mono-code text-xs text-slate-400">
                  [{concept.reading}]
                </span>
              )}
            </div>
            <p className="mt-1.5 font-mono-code text-sm font-medium text-sky-700 dark:text-sky-400">
              {concept.englishTitle}
            </p>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {concept.japaneseTitle}
            </p>
          </div>

          {/* One-Liner Highlight */}
          <blockquote className="mt-6 rounded-2xl border-l-4 border-sky-500 bg-slate-50 p-4 text-base font-medium leading-relaxed text-slate-900 dark:bg-slate-900 dark:text-slate-100">
            {concept.oneLiner}
          </blockquote>

          {/* Summary & Genesis */}
          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Overview / 概要
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                {concept.summary}
              </p>
            </div>

            <div>
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Genesis / 発祥と背景
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                {concept.genesis}
              </p>
            </div>

            {/* Evolution Timeline */}
            <div>
              <h3 className="font-mono-code text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Evolution / 変遷の記録
              </h3>
              <ol className="mt-3 space-y-2.5 border-l border-slate-200 pl-4 dark:border-slate-800">
                {concept.evolution.map((step, i) => (
                  <li key={i} className="relative text-sm text-slate-700 dark:text-slate-300">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-sky-500 bg-white dark:bg-slate-950" />
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Nuance / Boundaries */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-slate-700 dark:text-slate-300">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                輪郭と留保（{origin.label}）
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {concept.nuance}
              </p>
            </div>

            {/* Inquiry Prompt */}
            <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
              <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-sky-800 dark:text-sky-300">
                <Lightbulb className="h-4 w-4" />
                この言葉で問いを立てるなら
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-sky-950 dark:text-sky-100">
                {concept.inquiryPrompt}
              </p>
            </div>
          </div>

          {/* Tags & Connected Concepts */}
          <div className="mt-7 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {concept.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {relatedConcepts.length > 0 && (
              <div className="mt-5">
                <div className="flex items-center gap-1.5 font-mono-code text-xs font-semibold text-slate-500 uppercase dark:text-slate-400">
                  <GitBranch className="h-3.5 w-3.5" />
                  つながる概念へ跳ぶ
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {relatedConcepts.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectConcept(rel)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-sky-400 hover:bg-sky-50/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500"
                    >
                      <Sparkles className="h-3 w-3 text-sky-500" />
                      {rel.term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/70 sm:px-7">
          <span className="font-mono-code text-[11px] text-slate-400">
            ← → キーで前後の概念へ移動
          </span>
          <button
            type="button"
            onClick={handleCopyCitation}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                コピーしました
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                定義をコピー
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
