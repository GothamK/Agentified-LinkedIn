"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Filter,
  Newspaper,
  ShieldCheck,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { CurationViewMode } from "@/types/agents";

const DIGEST_ITEMS = [
  {
    id: "d1",
    tag: "Fintech · Blr",
    title: "UPI Intent & Credit-on-UPI L6 PM Wave",
    metric: "+28% Hiring",
    route: "/jobs" as const,
  },
  {
    id: "d2",
    tag: "B2B SaaS · Hyd/Blr",
    title: "Seat-Only → Hybrid AI Usage Pricing",
    metric: "124% NRR",
    route: "/companies" as const,
  },
  {
    id: "d3",
    tag: "Comp · Q4 2026",
    title: "30-Day Notice Lateral Jumps Beat Appraisals",
    metric: "+34% Hike",
    route: "/circles" as const,
  },
];

export function CurationAgentCard() {
  const {
    feedPosts,
    curationViewMode,
    setCurationViewMode,
    highlightedAgentId,
  } = useAppState();

  const [inspectOpen, setInspectOpen] = useState(false);

  const slopPosts = feedPosts.filter((p) => p.isAiSlop);
  const highSignalPosts = feedPosts.filter((p) => !p.isAiSlop);
  const avgSignal = Math.round(
    highSignalPosts.reduce((s, p) => s + p.signalScore, 0) /
      Math.max(1, highSignalPosts.length)
  );
  const isHighlighted = highlightedAgentId === "agent_curation";

  const modes: {
    id: CurationViewMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "high-signal", label: "High-Signal", icon: EyeOff },
    { id: "all", label: "All Posts", icon: Eye },
    { id: "digest", label: "Intel Digest", icon: Newspaper },
  ];

  return (
    <section
      id="agent-card-agent_curation"
      data-agent-id="agent_curation"
      data-locked="false"
      className="li-card p-6 rounded-2xl flex flex-col justify-between gap-5 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : "var(--border-subtle)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--text-on-accent)",
            }}
          >
            <Filter className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Signal Curation Agent
              </h2>
              <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
                Free
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Blocks AI engagement bait; surfaces verified India operator threads
            </p>
          </div>
        </div>
      </div>

      {/* Big Visual Signal Shield Metric */}
      <div className="li-card-subtle p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--status-success-bg)",
              color: "var(--status-success-text)",
            }}
          >
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <div
              className="text-xl font-extrabold leading-none"
              style={{ color: "var(--text-primary)" }}
            >
              {curationViewMode === "high-signal"
                ? `${slopPosts.length} AI Slop Hidden`
                : `${highSignalPosts.length} High-Signal`}
            </div>
            <div
              className="mt-1 text-[13px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              Avg Feed Signal {avgSignal}/100
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setInspectOpen((v) => !v)}
          data-testid="inspect-slop-btn"
          className="inline-flex h-10 items-center gap-1 rounded-full border px-3.5 text-xs font-bold cursor-pointer shrink-0"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          <span>{inspectOpen ? "Hide Audit" : "Inspect"}</span>
          {inspectOpen ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Expandable Audit or Digest */}
      {inspectOpen && (
        <div className="space-y-2">
          {slopPosts.map((sp) => (
            <div
              key={sp.id}
              className="flex items-start gap-2.5 rounded-xl border p-3 text-[13px]"
              style={{
                backgroundColor: "var(--status-danger-bg)",
                borderColor: "var(--status-danger-border)",
              }}
            >
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: "var(--status-danger-text)" }}
              />
              <div className="min-w-0">
                <div
                  className="font-bold truncate"
                  style={{ color: "var(--status-danger-text)" }}
                >
                  {sp.authorName} · Signal {sp.signalScore}/100
                </div>
                <p
                  className="line-clamp-2 text-xs"
                  style={{ color: "var(--text-primary)" }}
                >
                  {sp.slopReason}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {curationViewMode === "digest" && (
        <div className="space-y-2" data-testid="market-intel-digest">
          {DIGEST_ITEMS.map((d) => (
            <Link
              key={d.id}
              href={d.route}
              className="li-card-subtle flex items-center justify-between gap-3 px-3.5 py-2.5 transition-colors"
            >
              <div className="min-w-0">
                <div
                  className="text-xs font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {d.tag}
                </div>
                <div
                  className="text-sm font-bold truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {d.title}
                </div>
              </div>
              <span className="li-badge inline-flex items-center gap-1 px-2.5 py-1 text-xs shrink-0">
                {d.metric}
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Large Pill Mode Switcher */}
      <div
        role="tablist"
        aria-label="Curation View Modes"
        className="grid grid-cols-3 gap-1.5 rounded-full border p-1"
        style={{
          backgroundColor: "var(--bg-surface-subtle)",
          borderColor: "var(--border-subtle)",
        }}
      >
        {modes.map((m) => {
          const Icon = m.icon;
          const active = curationViewMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`curation-mode-${m.id}`}
              onClick={() => setCurationViewMode(m.id)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-bold transition-colors cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--accent-primary)"
                  : "transparent",
                color: active
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
              }}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{m.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
