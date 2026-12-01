"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CATEGORY_META,
  ORIGIN_META,
  type ConceptEntry,
} from "@/data/concepts";

interface ConceptIndexTableProps {
  concepts: ConceptEntry[];
  onSelect: (concept: ConceptEntry) => void;
}

export function ConceptIndexTable({
  concepts,
  onSelect,
}: ConceptIndexTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 font-mono-code text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <th className="px-4 py-3 font-semibold">Code</th>
              <th className="px-4 py-3 font-semibold">Term / English</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="hidden px-4 py-3 font-semibold md:table-cell">
                Origin
              </th>
              <th className="hidden px-4 py-3 font-semibold lg:table-cell">
                Definition
              </th>
              <th className="px-4 py-3 text-right font-semibold">Open</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {concepts.map((concept) => {
              const cat = CATEGORY_META[concept.category];
              const origin = ORIGIN_META[concept.originType];
              return (
                <tr
                  key={concept.id}
                  onClick={() => onSelect(concept)}
                  className="cursor-pointer transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/40"
                >
                  <td className="whitespace-nowrap px-4 py-3.5 font-mono-code text-xs text-slate-400 dark:text-slate-500">
                    {concept.code}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {concept.term}
                      </span>
                      {concept.status === "pending_review" && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                          要確認
                        </span>
                      )}
                    </div>
                    <div className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                      {concept.englishTitle}
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${cat.badgeClass}`}
                    >
                      {cat.label}
                    </span>
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300 md:table-cell">
                    {origin.label}
                  </td>
                  <td className="hidden max-w-md px-4 py-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 lg:table-cell">
                    {concept.oneLiner}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition group-hover:text-slate-900 dark:border-slate-700">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
