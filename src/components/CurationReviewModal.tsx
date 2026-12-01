"use client";

import React, { useEffect } from "react";
import { CheckCircle2, Eye, EyeOff, Lock, ShieldCheck, X } from "lucide-react";
import { HOLD_CANDIDATES, PENDING_REVIEW_CONCEPTS } from "@/data/pending-review";

interface CurationReviewModalProps {
  open: boolean;
  onClose: () => void;
  publishedCount: number;
  reviewPreviewEnabled: boolean;
  onToggleReviewPreview: () => void;
}

export function CurationReviewModal({
  open,
  onClose,
  publishedCount,
  reviewPreviewEnabled,
  onToggleReviewPreview,
}: CurationReviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="curation-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <div>
              <h2
                id="curation-modal-title"
                className="text-base font-bold text-slate-900 dark:text-white"
              >
                公開前確認・編集キュレーション状況
              </h2>
              <p className="font-mono-code text-[11px] text-slate-500 dark:text-slate-400">
                PRE-PUBLISH CURATION &amp; PRIVACY LEDGER
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto p-6">
          {/* Summary Banner */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
              <div className="font-mono-code text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                {publishedCount}
              </div>
              <div className="mt-1 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                公開対象（確認済み）
              </div>
              <p className="mt-0.5 text-[11px] text-emerald-700/80 dark:text-emerald-300/80">
                デフォルトのギャラリーに展示中
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
              <div className="font-mono-code text-2xl font-bold text-amber-700 dark:text-amber-300">
                {PENDING_REVIEW_CONCEPTS.length}
              </div>
              <div className="mt-1 text-xs font-semibold text-amber-900 dark:text-amber-200">
                公開前確認待ち（除外中）
              </div>
              <p className="mt-0.5 text-[11px] text-amber-700/80 dark:text-amber-300/80">
                表記揺れ・正式展開・事業構想確認
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="font-mono-code text-2xl font-bold text-slate-700 dark:text-slate-200">
                {HOLD_CANDIDATES.length}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                保留候補（原典未確認）
              </div>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                GDI / Sustainability Debt / HERO
              </p>
            </div>
          </div>

          {/* Local Review Preview Toggle */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/80 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                要確認候補のプレビュー表示（公開前チェック用）
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                FMP・AII・V2B・CAITEN・ORIGAMI・Application Factory を「要確認 PREVIEW」バッジ付きでギャラリーに仮表示して確認できます。
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleReviewPreview}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                reviewPreviewEnabled
                  ? "bg-amber-600 text-white hover:bg-amber-700"
                  : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
              }`}
            >
              {reviewPreviewEnabled ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  プレビューをOFFにする
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  要確認6件をプレビューする
                </>
              )}
            </button>
          </div>

          {/* Pending Review List */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold tracking-wider text-slate-500 uppercase">
              公開対象から除外中の「要確認」概念（{PENDING_REVIEW_CONCEPTS.length}件）
            </h3>
            <div className="mt-2.5 divide-y divide-slate-100 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {PENDING_REVIEW_CONCEPTS.map((item) => (
                <div key={item.id} className="p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs text-slate-400">
                        {item.code}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {item.term}
                      </span>
                      <span className="font-mono-code text-xs text-slate-500">
                        — {item.englishTitle}
                      </span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-amber-800 dark:text-amber-300">
                    確認事項：{item.reviewNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hold Candidates */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold tracking-wider text-slate-500 uppercase">
              保留候補（原典・定義未確認）
            </h3>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {HOLD_CANDIDATES.map((hold) => (
                <div
                  key={hold.term}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {hold.term}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {hold.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy & Security Guarantees */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-300">
              <Lock className="h-3.5 w-3.5" />
              非公開情報・プライバシー除外ポリシー
            </div>
            <ul className="mt-2 space-y-1 text-xs text-emerald-900/90 dark:text-emerald-200/90">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                非公開の原典索引ファイルおよび個人DriveのURLは、リポジトリや公開ビルド成果物に一切含まれません。
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                個人情報・勤務先・顧客名・社内固有名詞はすべて除外されています。
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                独自の命名と既存概念の独自解釈を明示的に区別し、世界初の主張を行いません。
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
