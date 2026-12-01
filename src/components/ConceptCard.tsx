"use client";

import React from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import {
  CATEGORY_META,
  ORIGIN_META,
  type ConceptEntry,
} from "@/data/concepts";

interface ConceptCardProps {
  concept: ConceptEntry;
  onSelect: (concept: ConceptEntry) => void;
  onTagClick?: (tag: string) => void;
}

export function ConceptCard({
  concept,
  onSelect,
  onTagClick,
}: ConceptCardProps) {
  const cat = CATEGORY_META[concept.category];
  const origin = ORIGIN_META[concept.originType];
  const isPending = concept.status === "pending_review";

  return (
    <article
      onClick={() => onSelect(concept)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(concept);
        }
      }}
      className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 ${
        isPending
          ? "border-amber-300/90 bg-amber-50/30 hover:border-amber-400 dark:border-amber-700/70 dark:bg-amber-950/20"
          : "border-slate-200/90 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
      }`}
    >
      <div>
        {/* Top Specimen Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono-code text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500">
              {concept.code}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${cat.badgeClass}`}
            >
              {cat.label}
            </span>
          </div>

          {isPending ? (
            <span className="rounded-full border border-amber-300 bg-amber-100 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-amber-800 dark:border-amber-700 dark:bg-amber-900/60 dark:text-amber-200">
              要確認 PREVIEW
            </span>
          ) : (
            <span className="font-mono-code text-[11px] text-slate-400 dark:text-slate-500">
              {concept.coinedAt}
            </span>
          )}
        </div>

        {/* Term & Bilingual Subtitle */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-400">
              {concept.term}
            </h3>
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:text-slate-600 dark:group-hover:text-sky-400" />
          </div>

          <p className="mt-1 font-mono-code text-xs font-medium text-slate-500 dark:text-slate-400">
            {concept.englishTitle}
          </p>
        </div>

        {/* One-liner definition */}
        <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {concept.oneLiner}
        </p>
      </div>

      {/* Footer metadata */}
      <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800/80">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {origin.label}
          </span>
          {concept.tags.slice(0, 2).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onTagClick?.(tag);
              }}
              className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[10px] text-slate-500 transition hover:border-sky-300 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-sky-700 dark:hover:text-sky-300"
            >
              #{tag}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
          <span className="inline-flex items-center gap-1 font-mono-code">
            <GitBranch className="h-3 w-3" />
            {concept.relatedIds.length} connections
          </span>
          <span className="font-medium text-slate-500 opacity-0 transition-opacity group-hover:opacity-100 dark:text-slate-300">
            標本を開く →
          </span>
        </div>
      </div>
    </article>
  );
}
