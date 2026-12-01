"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Network, RotateCcw } from "lucide-react";
import {
  CATEGORY_META,
  type ConceptCategory,
  type ConceptEntry,
} from "@/data/concepts";

interface ConstellationMapProps {
  concepts: ConceptEntry[];
  onSelectConcept: (concept: ConceptEntry) => void;
}

interface PositionedNode {
  concept: ConceptEntry;
  x: number;
  y: number;
  color: string;
}

const DOMAIN_ANCHORS: Record<
  ConceptCategory,
  { cx: number; cy: number; rx: number; ry: number; startAngle: number }
> = {
  philosophy: { cx: 255, cy: 275, rx: 195, ry: 185, startAngle: -2.4 },
  cognition: { cx: 565, cy: 135, rx: 135, ry: 78, startAngle: -2.1 },
  technology: { cx: 815, cy: 290, rx: 165, ry: 165, startAngle: -1.3 },
  creation: { cx: 555, cy: 425, rx: 145, ry: 70, startAngle: -2.2 },
};

export function ConstellationMap({
  concepts,
  onSelectConcept,
}: ConstellationMapProps) {
  const [activeId, setActiveId] = useState<string | null>(
    concepts[0]?.id ?? null
  );

  const { nodes, edges, nodeMap } = useMemo(() => {
    const grouped: Record<ConceptCategory, ConceptEntry[]> = {
      philosophy: [],
      cognition: [],
      technology: [],
      creation: [],
    };
    concepts.forEach((c) => {
      grouped[c.category].push(c);
    });

    const positioned: PositionedNode[] = [];
    (Object.keys(grouped) as ConceptCategory[]).forEach((cat) => {
      const list = grouped[cat];
      if (list.length === 0) return;
      const anchor = DOMAIN_ANCHORS[cat];
      list.forEach((concept, idx) => {
        // Arrange evenly along outer & inner rings with angular offset so labels stay well separated
        const total = list.length;
        const isInner = total > 6 && idx % 2 === 1;
        const ringFactor = isInner ? 0.52 : 1;
        const angleOffset = isInner ? Math.PI / total : 0;
        const angle =
          anchor.startAngle + (idx / total) * Math.PI * 2 + angleOffset;
        const x = Math.round(anchor.cx + Math.cos(angle) * anchor.rx * ringFactor);
        const y = Math.round(anchor.cy + Math.sin(angle) * anchor.ry * ringFactor);
        positioned.push({
          concept,
          x,
          y,
          color: CATEGORY_META[cat].nodeColor,
        });
      });
    });

    const map = new Map<string, PositionedNode>();
    positioned.forEach((n) => map.set(n.concept.id, n));

    const edgeSet = new Set<string>();
    const edgeList: Array<{ from: PositionedNode; to: PositionedNode; key: string }> =
      [];

    positioned.forEach((fromNode) => {
      fromNode.concept.relatedIds.forEach((targetId) => {
        const toNode = map.get(targetId);
        if (!toNode) return;
        const pairKey = [fromNode.concept.id, targetId].sort().join("--");
        if (edgeSet.has(pairKey)) return;
        edgeSet.add(pairKey);
        edgeList.push({ from: fromNode, to: toNode, key: pairKey });
      });
    });

    return { nodes: positioned, edges: edgeList, nodeMap: map };
  }, [concepts]);

  const activeNode =
    (activeId ? nodeMap.get(activeId) : undefined) ?? nodes[0] ?? null;

  const connectedIds = useMemo(() => {
    if (!activeNode) return new Set<string>();
    const set = new Set<string>([activeNode.concept.id]);
    activeNode.concept.relatedIds.forEach((id) => {
      if (nodeMap.has(id)) set.add(id);
    });
    // Also highlight reverse connections
    nodes.forEach((n) => {
      if (n.concept.relatedIds.includes(activeNode.concept.id)) {
        set.add(n.concept.id);
      }
    });
    return set;
  }, [activeNode, nodeMap, nodes]);

  return (
    <section
      id="constellation"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 sm:p-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 dark:border-slate-800 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-400">
              <Network className="h-3.5 w-3.5" />
              Concept Constellation
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              概念同士のつながりを辿る
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              言葉は単体ではなく星座のように繋がっています。気になるノードを選ぶと、影響し合う概念が浮かび上がります。
            </p>
          </div>

          {/* Domain Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {(Object.keys(CATEGORY_META) as ConceptCategory[]).map((cat) => {
              const hasItems = concepts.some((c) => c.category === cat);
              if (!hasItems) return null;
              const meta = CATEGORY_META[cat];
              return (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: meta.nodeColor }}
                  />
                  {meta.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Constellation Canvas + Live Inspector */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* SVG Canvas */}
          <div className="relative overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/70 lg:col-span-8">
            <div className="bg-gallery-grid pointer-events-none absolute inset-0 opacity-60" />
            <svg
              viewBox="0 0 1040 540"
              className="relative h-auto min-w-[660px] w-full select-none"
              role="img"
              aria-label="ISHIKEN LEXICON 概念相関マップ"
            >
              {/* Subtle Domain Aura Circles */}
              <circle
                cx={DOMAIN_ANCHORS.philosophy.cx}
                cy={DOMAIN_ANCHORS.philosophy.cy}
                r={215}
                className="fill-sky-500/[0.03] stroke-sky-500/15 dark:fill-sky-400/[0.04]"
                strokeDasharray="4 6"
              />
              <circle
                cx={DOMAIN_ANCHORS.cognition.cx}
                cy={DOMAIN_ANCHORS.cognition.cy}
                r={140}
                className="fill-amber-500/[0.03] stroke-amber-500/15 dark:fill-amber-400/[0.04]"
                strokeDasharray="4 6"
              />
              <circle
                cx={DOMAIN_ANCHORS.technology.cx}
                cy={DOMAIN_ANCHORS.technology.cy}
                r={190}
                className="fill-teal-500/[0.03] stroke-teal-500/15 dark:fill-teal-400/[0.04]"
                strokeDasharray="4 6"
              />

              {/* Connection Edges */}
              {edges.map(({ from, to, key }) => {
                const isHighlighted =
                  activeNode &&
                  (from.concept.id === activeNode.concept.id ||
                    to.concept.id === activeNode.concept.id);
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2 - 18;
                return (
                  <path
                    key={key}
                    d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                    fill="none"
                    stroke={isHighlighted ? activeNode.color : "currentColor"}
                    strokeWidth={isHighlighted ? 2.2 : 1}
                    className={
                      isHighlighted
                        ? "opacity-90 transition-all duration-300"
                        : "text-slate-300/70 transition-all duration-300 dark:text-slate-700/60"
                    }
                  />
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isActive = activeNode?.concept.id === node.concept.id;
                const isConnected = connectedIds.has(node.concept.id);
                const dimmed = activeNode && !isConnected;
                const shortLabel =
                  node.concept.term.length > 16
                    ? `${node.concept.term.slice(0, 15)}…`
                    : node.concept.term;
                const pillWidth = Math.max(54, shortLabel.length * 7.2 + 16);

                return (
                  <g
                    key={node.concept.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setActiveId(node.concept.id)}
                    onMouseEnter={() => setActiveId(node.concept.id)}
                    className="cursor-pointer transition-opacity duration-200"
                    style={{ opacity: dimmed ? 0.28 : 1 }}
                  >
                    <title>{node.concept.term}</title>
                    {isActive && (
                      <circle
                        r={19}
                        fill="none"
                        stroke={node.color}
                        strokeWidth={1.8}
                        strokeOpacity={0.45}
                      />
                    )}
                    <circle
                      r={isActive ? 11 : isConnected ? 8.5 : 7}
                      fill={isActive ? node.color : "#ffffff"}
                      stroke={node.color}
                      strokeWidth={isActive ? 3 : 2.5}
                      className="dark:fill-slate-900"
                    />
                    {isActive && (
                      <circle r={4} fill="#ffffff" className="dark:fill-slate-950" />
                    )}

                    {/* Label pill */}
                    <g transform="translate(0, 23)">
                      <rect
                        x={-pillWidth / 2}
                        y={-11}
                        width={pillWidth}
                        height={16}
                        rx={6}
                        className="fill-white/90 stroke-slate-200/80 dark:fill-slate-900/90 dark:stroke-slate-700/80"
                        strokeWidth={0.8}
                      />
                      <text
                        textAnchor="middle"
                        y={1}
                        className={`font-mono-code text-[10.5px] ${
                          isActive
                            ? "fill-slate-950 font-bold dark:fill-white"
                            : "fill-slate-700 font-medium dark:fill-slate-300"
                        }`}
                      >
                        {shortLabel}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Node Inspector Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60 lg:col-span-4">
            {activeNode ? (
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-semibold text-slate-400">
                    {activeNode.concept.code} · SELECTED NODE
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveId(concepts[0]?.id ?? null)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>

                <div className="mt-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      CATEGORY_META[activeNode.concept.category].badgeClass
                    }`}
                  >
                    {CATEGORY_META[activeNode.concept.category].label}
                  </span>
                  <h3 className="mt-2.5 text-2xl font-bold text-slate-900 dark:text-white">
                    {activeNode.concept.term}
                  </h3>
                  <p className="font-mono-code text-xs text-slate-500 dark:text-slate-400">
                    {activeNode.concept.englishTitle}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {activeNode.concept.oneLiner}
                </p>

                {/* Connected pills */}
                <div className="mt-5">
                  <div className="font-mono-code text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    つながる概念（クリックで移動）
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {Array.from(connectedIds)
                      .filter((id) => id !== activeNode.concept.id)
                      .map((id) => {
                        const target = nodeMap.get(id)?.concept;
                        if (!target) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setActiveId(id)}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
                          >
                            {target.term}
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            ) : null}

            {activeNode && (
              <button
                type="button"
                onClick={() => onSelectConcept(activeNode.concept)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 dark:bg-white dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>「{activeNode.concept.term}」の標本を開く</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
