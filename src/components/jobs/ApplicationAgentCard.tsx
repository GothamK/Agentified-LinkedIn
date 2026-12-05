"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  CompanyLogoBadge,
  VisualMiniStepper,
} from "@/components/visuals/MockVisuals";

export function ApplicationAgentCard() {
  const {
    jobs,
    selectedJobId,
    applyToJob,
    earnedBadges,
    referralPaths,
    profileData,
    highlightedAgentId,
  } = useAppState();

  const [view, setView] = useState<"apply" | "proof">("apply");

  const selectedJob = jobs.find((j) => j.id === selectedJobId) ?? jobs[0];
  const matchingBadges = earnedBadges.filter((b) =>
    b.targetCompanies.includes(selectedJob.company)
  );
  const activeReferral = referralPaths.find((r) => r.jobId === selectedJob.id);
  const isHighlighted = highlightedAgentId === "agent_application";

  return (
    <section
      id="agent-card-agent_application"
      data-agent-id="agent_application"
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
        <div className="flex items-center gap-3.5 min-w-0">
          <CompanyLogoBadge company={selectedJob.company} size="lg" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Application Agent
              </h2>
              <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
                Free
              </span>
            </div>
            <p
              data-testid="application-selected-role"
              className="mt-0.5 text-sm font-semibold truncate"
              style={{ color: "var(--accent-primary)" }}
            >
              {selectedJob.company} · {selectedJob.ctcRangeLpa}
            </p>
          </div>
        </div>
      </div>

      {/* Compact View Switch */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setView("apply")}
          className="h-9 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              view === "apply"
                ? "var(--accent-tint)"
                : "var(--bg-surface-subtle)",
            color:
              view === "apply"
                ? "var(--accent-primary)"
                : "var(--text-secondary)",
          }}
        >
          Tailored Packet
        </button>
        <button
          type="button"
          onClick={() => setView("proof")}
          className="h-9 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              view === "proof"
                ? "var(--accent-tint)"
                : "var(--bg-surface-subtle)",
            color:
              view === "proof"
                ? "var(--accent-primary)"
                : "var(--text-secondary)",
          }}
        >
          Proof &amp; Referral
        </button>
      </div>

      {/* Readiness Checklist (Icons + Concise Signals) */}
      {view === "apply" ? (
        <div className="space-y-3">
          <VisualMiniStepper steps={["JD Scan", "ATS 96%", "Ready"]} completedCount={3} />
          <div className="space-y-2 text-[13px]">
            <div className="li-card-subtle flex items-center justify-between px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--text-primary)" }}>
                <FileCheck2 className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
                Resume Aligned
              </span>
              <span className="li-badge-success px-2 py-0.5 text-xs">96/100</span>
            </div>
            <div className="li-card-subtle flex items-center justify-between px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--text-primary)" }}>
                <Clock className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
                {profileData.noticePeriodDays}d Notice Match
              </span>
              <span className="li-badge px-2 py-0.5 text-xs">
                {selectedJob.noticePeriodTolerance}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-[13px]">
          <div className="li-card-subtle flex items-center justify-between px-3.5 py-3">
            <span className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--text-primary)" }}>
              <Award className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
              Verified Skill-Proof
            </span>
            <span
              className={`${
                matchingBadges.length > 0 ? "li-badge-success" : "li-badge-warning"
              } px-2.5 py-0.5 text-xs`}
            >
              {matchingBadges.length > 0
                ? `${matchingBadges[0].percentile}`
                : "Optional"}
            </span>
          </div>
          <div className="li-card-subtle flex items-center justify-between px-3.5 py-3">
            <span className="inline-flex items-center gap-2 font-semibold" style={{ color: "var(--text-primary)" }}>
              <Users className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
              Warm Referral
            </span>
            {activeReferral?.requested ? (
              <span className="li-badge-success inline-flex items-center gap-1 px-2.5 py-0.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5" />
                Linked
              </span>
            ) : (
              <Link
                href="/network"
                className="text-xs font-bold hover:underline"
                style={{ color: "var(--accent-primary)" }}
              >
                Request →
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Primary h-11 CTA */}
      {selectedJob.applied ? (
        <div
          data-testid="application-already-submitted"
          className="li-badge-success h-11 w-full inline-flex items-center justify-center gap-2 text-sm"
        >
          <CheckCircle2 className="h-4 w-4" />
          Submitted &amp; Synced to Telemetry
        </div>
      ) : (
        <button
          type="button"
          onClick={() => applyToJob(selectedJob.id)}
          data-testid="submit-application-btn"
          className="li-btn-primary h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <Send className="h-4 w-4" />
          Tailored Apply ({selectedJob.company})
        </button>
      )}
    </section>
  );
}
