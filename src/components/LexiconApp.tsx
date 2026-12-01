"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  CATEGORY_META,
  CONCEPTS,
  ORIGIN_META,
  type ConceptCategory,
  type ConceptEntry,
  type OriginType,
} from "@/data/concepts";
import { PENDING_REVIEW_CONCEPTS } from "@/data/pending-review";
import { C3CubeMark, Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { ConstellationMap } from "./ConstellationMap";
import { SerendipityLab } from "./SerendipityLab";
import { ConceptCard } from "./ConceptCard";
import { ConceptIndexTable } from "./ConceptIndexTable";
import { ConceptDetailModal } from "./ConceptDetailModal";
import { CurationReviewModal } from "./CurationReviewModal";

function subscribeTheme(callback: () => void) {
  window.addEventListener("ishiken-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("ishiken-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

export function LexiconApp() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [selectedCategory, setSelectedCategory] = useState<
    ConceptCategory | "all"
  >("all");
  const [selectedOrigin, setSelectedOrigin] = useState<OriginType | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [selectedConcept, setSelectedConcept] = useState<ConceptEntry | null>(
    null
  );
  const [curationOpen, setCurationOpen] = useState(false);
  const [reviewPreviewEnabled, setReviewPreviewEnabled] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const publishedConcepts = useMemo(
    () => CONCEPTS.filter((c) => c.status === "published"),
    []
  );

  const visibleCatalog = useMemo(() => {
    if (reviewPreviewEnabled) {
      return [...publishedConcepts, ...PENDING_REVIEW_CONCEPTS];
    }
    return publishedConcepts;
  }, [publishedConcepts, reviewPreviewEnabled]);

  // Support #concept-<id> deep linking
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#concept-")) {
        const id = hash.replace("#concept-", "");
        const match = visibleCatalog.find((c) => c.id === id);
        if (match) setSelectedConcept(match);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [visibleCatalog]);

  // Global keyboard shortcut `/` or Cmd/Ctrl + K to focus search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.key === "/" && !isInput) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => searchInputRef.current?.focus(), 180);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      localStorage.setItem("ishiken-lexicon-theme", next);
    } catch {
      // Ignore storage failures
    }
    window.dispatchEvent(new Event("ishiken-theme-change"));
  };

  const handleOpenConcept = (concept: ConceptEntry) => {
    setSelectedConcept(concept);
    try {
      window.history.replaceState(null, "", `#concept-${concept.id}`);
    } catch {
      // Ignore history restrictions
    }
  };

  const handleCloseConcept = () => {
    setSelectedConcept(null);
    if (window.location.hash.startsWith("#concept-")) {
      try {
        window.history.replaceState(null, "", "#gallery");
      } catch {
        // Ignore
      }
    }
  };

  const handleRandomPick = () => {
    if (visibleCatalog.length === 0) return;
    const pool = visibleCatalog.filter((c) => c.id !== selectedConcept?.id);
    const source = pool.length > 0 ? pool : visibleCatalog;
    const pick = source[Math.floor(Math.random() * source.length)];
    if (pick) handleOpenConcept(pick);
  };

  const handleFocusSearch = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInputRef.current?.focus(), 220);
  };

  const filteredConcepts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleCatalog.filter((c) => {
      if (selectedCategory !== "all" && c.category !== selectedCategory) {
        return false;
      }
      if (selectedOrigin !== "all" && c.originType !== selectedOrigin) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        c.code,
        c.term,
        c.englishTitle,
        c.japaneseTitle,
        c.reading ?? "",
        c.oneLiner,
        c.summary,
        c.genesis,
        ...c.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [visibleCatalog, selectedCategory, selectedOrigin, searchQuery]);

  const activeCategoryCount = useMemo(() => {
    const cats = new Set(visibleCatalog.map((c) => c.category));
    return cats.size;
  }, [visibleCatalog]);

  const hasFilters =
    selectedCategory !== "all" ||
    selectedOrigin !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={handleFocusSearch}
        onRandomPick={handleRandomPick}
        onOpenCuration={() => setCurationOpen(true)}
        publishedCount={publishedConcepts.length}
        pendingCount={PENDING_REVIEW_CONCEPTS.length}
        reviewPreviewEnabled={reviewPreviewEnabled}
      />

      <main className="flex-1">
        <HeroSection
          publishedCount={publishedConcepts.length}
          categoryCount={activeCategoryCount}
          onRandomPick={handleRandomPick}
        />

        {/* Review Preview Alert Banner (Only when local preview toggle is active) */}
        {reviewPreviewEnabled && (
          <div className="border-b border-amber-300/80 bg-amber-50/90 px-4 py-3 text-center text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
            <span className="font-semibold">
              公開前確認プレビュー表示中：
            </span>
            要確認の {PENDING_REVIEW_CONCEPTS.length} 概念（FMP・AII・V2B・CAITEN・ORIGAMI・Application Factory）を仮表示しています。公開用デフォルトでは除外されています。
            <button
              type="button"
              onClick={() => setReviewPreviewEnabled(false)}
              className="ml-3 rounded-lg border border-amber-400 bg-white px-2.5 py-0.5 font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
            >
              公開状態に戻す
            </button>
          </div>
        )}

        {/* Main Gallery / Lexicon Section */}
        <section
          id="gallery"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono-code text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                Concept Catalog
              </div>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                探究の言葉たち
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                カードをクリックすると、発祥・変遷・留保・関連する問いまで読めます。
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setViewMode("cards")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === "cards"
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  カード
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === "table"
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  辞典一覧
                </button>
              </div>
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="mt-6 space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="言葉、英語名、意味、タグで検索… (例: FIVE, AI, 余白, 可塑性)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-800 dark:bg-slate-950 dark:text-white dark:focus:border-sky-500"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="検索をクリア"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 dark:hover:bg-slate-800"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Origin Type Filter */}
              <div className="flex items-center gap-2">
                <label
                  htmlFor="origin-filter"
                  className="shrink-0 font-mono-code text-[11px] font-semibold text-slate-500 dark:text-slate-400"
                >
                  区分:
                </label>
                <select
                  id="origin-filter"
                  value={selectedOrigin}
                  onChange={(e) =>
                    setSelectedOrigin(e.target.value as OriginType | "all")
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-700 focus:border-sky-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 lg:w-52"
                >
                  <option value="all">すべての成立区分</option>
                  {(Object.keys(ORIGIN_META) as OriginType[]).map((origin) => (
                    <option key={origin} value={origin}>
                      {ORIGIN_META[origin].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Pills + Result Counter */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800/80">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === "all"
                      ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                  }`}
                >
                  All ({visibleCatalog.length})
                </button>

                {(Object.keys(CATEGORY_META) as ConceptCategory[]).map(
                  (catKey) => {
                    const count = visibleCatalog.filter(
                      (c) => c.category === catKey
                    ).length;
                    if (count === 0) return null;
                    const active = selectedCategory === catKey;
                    return (
                      <button
                        key={catKey}
                        type="button"
                        onClick={() => setSelectedCategory(catKey)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                          active
                            ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                        }`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: CATEGORY_META[catKey].nodeColor,
                          }}
                        />
                        {CATEGORY_META[catKey].label} ({count})
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-3 font-mono-code text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Showing <strong className="text-slate-900 dark:text-white">{filteredConcepts.length}</strong>{" "}
                  concept{filteredConcepts.length === 1 ? "" : "s"}
                </span>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedOrigin("all");
                      setSearchQuery("");
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Concept Grid or Table */}
          <div className="mt-8">
            {filteredConcepts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center dark:border-slate-700 dark:bg-slate-900/50">
                <Sparkles className="mx-auto h-7 w-7 text-slate-400" />
                <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                  条件に一致する概念が見つかりませんでした。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedOrigin("all");
                    setSearchQuery("");
                  }}
                  className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  フィルタをリセットする
                </button>
              </div>
            ) : viewMode === "cards" ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredConcepts.map((concept) => (
                  <ConceptCard
                    key={concept.id}
                    concept={concept}
                    onSelect={handleOpenConcept}
                    onTagClick={(tag) => setSearchQuery(tag)}
                  />
                ))}
              </div>
            ) : (
              <ConceptIndexTable
                concepts={filteredConcepts}
                onSelect={handleOpenConcept}
              />
            )}
          </div>
        </section>

        {/* Interactive Concept Constellation */}
        <ConstellationMap
          concepts={visibleCatalog}
          onSelectConcept={handleOpenConcept}
        />

        {/* Touch then Watch / Concept Fusion Lab */}
        <SerendipityLab
          concepts={visibleCatalog}
          onSelectConcept={handleOpenConcept}
        />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <C3CubeMark className="mt-0.5 h-8 w-8 shrink-0" />
            <div>
              <div className="font-mono-code text-sm font-bold text-slate-900 dark:text-white">
                ISHIKEN LEXICON — by C³ Creators
              </div>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                完成した学術理論を主張する場ではなく、探究から生まれた言葉を育てていく生きたギャラリー。
                独自の命名と既存概念の独自解釈を区別し、世界初の主張は行いません。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCurationOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              公開前確認・編集ポリシー
            </button>
            <span className="font-mono-code text-xs font-semibold text-slate-400">
              Keep Touching Childlike.
            </span>
          </div>
        </div>
      </footer>

      {/* Specimen Detail Modal */}
      <ConceptDetailModal
        concept={selectedConcept}
        allVisibleConcepts={visibleCatalog}
        onClose={handleCloseConcept}
        onSelectConcept={handleOpenConcept}
      />

      {/* Pre-Publish Curation Ledger Modal */}
      <CurationReviewModal
        open={curationOpen}
        onClose={() => setCurationOpen(false)}
        publishedCount={publishedConcepts.length}
        reviewPreviewEnabled={reviewPreviewEnabled}
        onToggleReviewPreview={() => setReviewPreviewEnabled((v) => !v)}
      />
    </div>
  );
}
