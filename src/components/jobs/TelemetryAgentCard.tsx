"use client";

import React, { useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Crown,
  Lock,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  LockedVisualPreview,
  RiskGaugeBar,
} from "@/components/visuals/MockVisuals";

export function TelemetryAgentCard() {
  const {
    mode,
    setMode,
    jobs,
    selectedJobId,
    applications,
    runFreshTelemetryScan,
    highlightedAgentId,
  } = useAppState();

  const [view, setView] = useState<"radar" | "all">("radar");

  const selectedJob = jobs.find((j) => j.id === selectedJobId) ?? jobs[0];
  const selectedApp =
    applications.find((a) => a.jobId === selectedJob.id) ?? applications[0];
  const isLocked = mode === "free";
  const isHighlighted = highlightedAgentId === "agent_telemetry";

  // =========================================================================
  // FREE MODE: CLEAN ENLARGED LOCKED GOLD CARD
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id="agent-card-agent_telemetry"
        data-agent-id="agent_telemetry"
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
                Callback Telemetry
              </h2>
              <span className="li-badge-premium inline-flex items-center gap-1 px-2.5 py-0.5 text-xs shrink-0">
                <Crown className="h-3 w-3" />
                A1
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Ghost-job risk, recruiter pulse &amp; live callback odds
            </p>
          </div>
        </div>

        <LockedVisualPreview type="telemetry" />

        <div className="space-y-3">
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            Reveal live recruiter timestamps and ghost-job probability across {applications.length} applications.
          </p>
          <button
            type="button"
            onClick={() => setMode("premium")}
            data-testid="unlock-agent_telemetry"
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
  // PREMIUM MODE: VISUAL GAUGE + RECRUITER PULSE + SHORTLIST KPI
  // =========================================================================
  return (
    <section
      id="agent-card-agent_telemetry"
      data-agent-id="agent_telemetry"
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
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: "var(--premium-gradient)",
              color: "var(--text-on-accent)",
            }}
          >
            <Activity className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Callback Telemetry
              </h2>
              <span className="li-badge-premium px-2 py-0.5 text-xs shrink-0">
                A1
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {selectedJob.company} live signal radar
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={runFreshTelemetryScan}
          data-testid="run-fresh-telemetry-scan"
          title="Run Fresh Signal Scan"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border cursor-pointer"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--accent-primary)",
          }}
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Mode Pills */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setView("radar")}
          className="h-9 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              view === "radar"
                ? "var(--accent-tint)"
                : "var(--bg-surface-subtle)",
            color:
              view === "radar"
                ? "var(--accent-primary)"
                : "var(--text-secondary)",
          }}
        >
          Live Radar
        </button>
        <button
          type="button"
          data-testid="telemetry-compare-all-btn"
          onClick={() => setView("all")}
          className="h-9 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              view === "all"
                ? "var(--accent-tint)"
                : "var(--bg-surface-subtle)",
            color:
              view === "all"
                ? "var(--accent-primary)"
                : "var(--text-secondary)",
          }}
        >
          My Apps ({applications.length})
        </button>
      </div>

      {view === "radar" ? (
        <div className="space-y-4">
          <RiskGaugeBar
            riskPercent={selectedJob.ghostJobRiskScore}
            label="Ghost Risk"
          />

          <div className="grid grid-cols-2 gap-3">
            <div className="li-card-subtle p-3.5">
              <div
                className="inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: "var(--status-success-text)" }}
              >
                <span
                  className="h-2 w-2 rounded-full animate-pulse-soft"
                  style={{ backgroundColor: "var(--status-success-text)" }}
                />
                Recruiter Active
              </div>
              <div
                className="mt-1 text-base font-extrabold inline-flex items-center gap-1"
                style={{ color: "var(--text-primary)" }}
              >
                <Clock className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
                {selectedJob.recruiterLastActive}
              </div>
            </div>

            <div className="li-card-subtle p-3.5">
              <div
                className="text-xs font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                Shortlist Rate
              </div>
              <div
                className="mt-1 text-base font-extrabold"
                style={{ color: "var(--accent-primary)" }}
              >
                {selectedJob.shortlistRatePercent}% of {selectedJob.applicantsCount}
              </div>
            </div>
          </div>

          {selectedApp && (
            <div className="li-card-subtle flex items-center justify-between px-3.5 py-2.5 text-[13px]">
              <span
                className="inline-flex items-center gap-1.5 font-bold truncate"
                style={{ color: "var(--text-primary)" }}
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--status-success-text)" }}
                />
                {selectedApp.company}: {selectedApp.stage}
              </span>
              <span className="li-badge-premium px-2.5 py-0.5 text-xs shrink-0">
                {selectedApp.callbackProbability}% Odds
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2.5" data-testid="telemetry-all-applications">
          {applications.slice(0, 3).map((app) => (
            <div
              key={app.id}
              data-telemetry-company={app.company}
              className="li-card-subtle flex items-center justify-between gap-2 px-3.5 py-3 text-[13px]"
            >
              <div className="min-w-0">
                <div
                  className="font-bold truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {app.company}
                </div>
                <div
                  className="text-xs truncate"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {app.stage} · {app.recruiterLastActive}
                </div>
              </div>
              <span className="li-badge-premium px-2.5 py-1 text-xs shrink-0">
                {app.callbackProbability}% Odds
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
