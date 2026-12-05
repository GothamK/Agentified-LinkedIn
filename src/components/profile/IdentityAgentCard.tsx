"use client";

import React, { useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Search,
  Sparkles,
  Target,
  User,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { MatchScoreRing } from "@/components/visuals/MockVisuals";

type AuditScenario = "seo" | "metrics" | "role";

export function IdentityAgentCard() {
  const {
    profileData,
    updateProfileLogistics,
    applyImpactMetricsUpgrade,
    highlightedAgentId,
  } = useAppState();

  const [scenario, setScenario] = useState<AuditScenario>("seo");
  const [appliedMsg, setAppliedMsg] = useState<string | null>(null);

  const isHighlighted = highlightedAgentId === "agent_identity";

  const handleApply = () => {
    if (scenario === "seo") {
      updateProfileLogistics({
        headline:
          "Senior Product Manager (L6) · B2B SaaS Monetization (124% NRR) & UPI Checkout (+3.8% SR) | 30-Day Notice | Hyd / Blr",
        boostScore: 6,
      });
      setAppliedMsg("SEO headline synced across Profile & Home!");
    } else if (scenario === "metrics") {
      applyImpactMetricsUpgrade();
      setAppliedMsg("Experience upgraded with ₹142 Cr GMV & 124% NRR!");
    } else {
      updateProfileLogistics({
        headline:
          "Lead Fintech Product Manager (L6) · UPI Checkout, Issuing & Risk Ops | 30-Day Notice | Bengaluru / Hyderabad",
        boostScore: 5,
      });
      setAppliedMsg("Fintech L6 positioning applied globally!");
    }
    setTimeout(() => setAppliedMsg(null), 3200);
  };

  return (
    <section
      id="agent-card-agent_identity"
      data-agent-id="agent_identity"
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
      {/* Header + SEO Score Ring */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--text-on-accent)",
            }}
          >
            <User className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Identity Positioning
              </h2>
              <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
                Free
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              1-click recruiter SEO &amp; impact metrics audit
            </p>
          </div>
        </div>

        <MatchScoreRing
          percent={profileData.positioningScore}
          size={62}
          sublabel="SEO"
        />
      </div>

      {/* 3 Scenario Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "seo" as const, label: "SEO Rewrite", icon: Search },
          { id: "metrics" as const, label: "Impact Metrics", icon: BarChart3 },
          { id: "role" as const, label: "Fintech Track", icon: Target },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = scenario === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`identity-scenario-${tab.id}`}
              onClick={() => setScenario(tab.id)}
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

      {/* Concise 2-Line Audit Preview */}
      <div className="li-card-subtle p-4 space-y-1.5">
        <div
          className="text-sm font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          {scenario === "seo"
            ? "+44% Bengaluru/Hyd Recruiter Search Lift"
            : scenario === "metrics"
            ? "Quantify ₹142 Cr GMV & 124% NRR Bullets"
            : "+46% Fintech L6 Inbound Positioning"}
        </div>
        <p
          className="text-sm line-clamp-2"
          style={{ color: "var(--text-secondary)" }}
        >
          {scenario === "seo"
            ? "Adds high-weight recruiter terms (124% NRR, +3.8% UPI SR, 30-Day Notice) directly into your global headline."
            : scenario === "metrics"
            ? "Rewrites PayGrid Cloud & FinPulse experience bullets with concrete Indian fintech & SaaS metrics."
            : "Aligns your headline and Open-to-Work charters for Razorpay, Zeta, and Swiggy L6 PM loops."}
        </p>
      </div>

      {appliedMsg && (
        <div
          data-testid="identity-applied-toast"
          className="inline-flex items-center gap-1.5 text-sm font-bold"
          style={{ color: "var(--status-success-text)" }}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{appliedMsg}</span>
        </div>
      )}

      <button
        type="button"
        onClick={handleApply}
        data-testid="apply-seo-rewrite-btn"
        className="li-btn-primary h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
      >
        <Sparkles className="h-4 w-4" />
        Apply 1-Click Optimization
      </button>
    </section>
  );
}
