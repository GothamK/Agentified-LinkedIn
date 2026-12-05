"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  Crown,
  IndianRupee,
  Lock,
  MessageSquareQuote,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  CompanyLogoBadge,
  LockedVisualPreview,
} from "@/components/visuals/MockVisuals";

type IntelView = "velocity" | "ctc" | "sentiment";

export function EmployerIntelCard() {
  const {
    mode,
    setMode,
    companyIntel,
    selectedCompanyId,
    circleThreads,
    setSelectedJobId,
    highlightedAgentId,
  } = useAppState();

  const [view, setView] = useState<IntelView>("velocity");

  const company =
    companyIntel.find((c) => c.id === selectedCompanyId) ?? companyIntel[0];
  const isLocked = mode === "free";
  const isHighlighted = highlightedAgentId === "agent_employer_intel";

  const matchingThreads = circleThreads.filter((t) =>
    company.name.toLowerCase().includes(t.companyTag.toLowerCase())
  );

  // =========================================================================
  // FREE MODE: CLEAN ENLARGED LOCKED GOLD CARD
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id="agent-card-agent_employer_intel"
        data-agent-id="agent_employer_intel"
        data-locked="true"
        className="li-card-premium-locked p-6 rounded-2xl flex flex-col justify-between gap-5 transition-all duration-200"
        style={{
          boxShadow: isHighlighted
            ? "0 0 0 2px var(--premium-highlight)"
            : undefined,
        }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--premium-badge-bg)",
              color: "var(--premium-badge-text)",
            }}
          >
            <Lock className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Employer Intelligence
              </h2>
              <span className="li-badge-premium inline-flex items-center gap-1 px-2.5 py-0.5 text-xs shrink-0">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              6-mo hiring velocity, L4–L6 CTC bands &amp; attrition radar
            </p>
          </div>
        </div>

        <LockedVisualPreview type="intel" />

        <div className="space-y-3">
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            Unlock private {company.name} salary percentiles, headcount velocity &amp; interview pass rates.
          </p>
          <button
            type="button"
            onClick={() => setMode("premium")}
            data-testid="unlock-agent_employer_intel"
            className="li-btn-premium h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Unlock in Premium Mode
          </button>
        </div>
      </section>
    );
  }

  // =========================================================================
  // PREMIUM MODE: VISUAL HIRING BAR CHART + CTC BARS + SENTIMENT PULSE
  // =========================================================================
  const maxBar = Math.max(
    ...company.monthlyHiringTrend.map((m) => Math.max(m.hired, m.attrition)),
    30
  );

  return (
    <section
      id="agent-card-agent_employer_intel"
      data-agent-id="agent_employer_intel"
      data-locked="false"
      className="li-card p-6 rounded-2xl flex flex-col justify-between gap-5 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : "var(--border-accent)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <CompanyLogoBadge company={company.name} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {company.name} Intel
              </h2>
              <span className="li-badge-premium px-2 py-0.5 text-xs shrink-0">
                Premium
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {company.sector}
            </p>
          </div>
        </div>
        <Building2
          className="h-5 w-5 shrink-0"
          style={{ color: "var(--accent-primary)" }}
        />
      </div>

      {/* 3 Compact Icon Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "velocity" as const, label: "Hiring", icon: BarChart3 },
          { id: "ctc" as const, label: "CTC Bands", icon: IndianRupee },
          { id: "sentiment" as const, label: "Sentiment", icon: MessageSquareQuote },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`intel-view-${tab.id}`}
              onClick={() => setView(tab.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--accent-primary)"
                  : "var(--bg-surface-subtle)",
                color: active
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
              }}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* View Content */}
      {view === "velocity" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="li-card-subtle p-3.5">
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Product Growth
              </div>
              <div
                className="mt-1 text-base font-extrabold inline-flex items-center gap-1"
                style={{ color: "var(--status-success-text)" }}
              >
                <TrendingUp className="h-4 w-4" />
                {company.headcountVelocity.split(" ")[0]}
              </div>
            </div>
            <div className="li-card-subtle p-3.5">
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                12-Mo Attrition
              </div>
              <div
                className="mt-1 text-base font-extrabold"
                style={{ color: "var(--text-primary)" }}
              >
                {company.attritionRate.split(" ")[0]}
              </div>
            </div>
          </div>

          <div className="li-card-subtle p-4">
            <div className="grid grid-cols-6 gap-2.5 items-end h-28">
              {company.monthlyHiringTrend.map((m) => (
                <div
                  key={m.month}
                  className="flex flex-col items-center gap-1 h-full justify-end"
                >
                  <div className="flex items-end gap-1 w-full justify-center h-20">
                    <div
                      className="w-3.5 rounded-t"
                      style={{
                        height: `${Math.max(15, Math.round((m.hired / maxBar) * 100))}%`,
                        backgroundColor: "var(--accent-primary)",
                      }}
                    />
                    <div
                      className="w-2.5 rounded-t opacity-75"
                      style={{
                        height: `${Math.max(10, Math.round((m.attrition / maxBar) * 100))}%`,
                        backgroundColor: "var(--status-danger-text)",
                      }}
                    />
                  </div>
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {m.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "ctc" && (
        <div className="space-y-3">
          {company.levelCtcBands.map((row, idx) => (
            <div key={row.level} className="li-card-subtle p-3.5 space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-extrabold" style={{ color: "var(--accent-primary)" }}>
                  {row.level} PM · {row.total}
                </span>
                <span className="li-badge-success px-2 py-0.5 text-xs">
                  {row.vsMarket.split(" ")[0]}
                </span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "var(--bg-surface)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${58 + idx * 18}%`,
                    background: "var(--premium-gradient)",
                  }}
                />
              </div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Fixed {row.fixed} · Var {row.variable} · Equity {row.esop}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === "sentiment" && (
        <div className="space-y-3">
          {company.interviewRounds.slice(0, 3).map((r, i) => (
            <div
              key={i}
              className="li-card-subtle flex items-center justify-between gap-2 px-3.5 py-2.5 text-[13px]"
            >
              <span className="font-bold truncate" style={{ color: "var(--text-primary)" }}>
                {r.round.split("—")[0]}
              </span>
              <span className="li-badge-premium px-2.5 py-0.5 text-xs shrink-0">
                Pass {r.passRate}
              </span>
            </div>
          ))}
          {matchingThreads[0] && (
            <p
              className="text-[13px] line-clamp-2"
              style={{ color: "var(--text-secondary)" }}
            >
              Peer Circle: “{matchingThreads[0].title}”
            </p>
          )}
        </div>
      )}

      {/* Primary h-11 CTA */}
      <Link
        href="/jobs"
        onClick={() => setSelectedJobId(company.linkedJobId)}
        className="li-btn-secondary h-11 w-full inline-flex items-center justify-center gap-2 text-sm"
      >
        <Briefcase className="h-4 w-4" />
        <span>View {company.openPmRoles} Open Roles</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
