"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Route,
  Send,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  CompanyLogoBadge,
  MatchScoreRing,
  UserAvatar,
} from "@/components/visuals/MockVisuals";

export function ReferralPathfindingCard() {
  const {
    profileData,
    jobs,
    selectedJobId,
    setSelectedJobId,
    referralPaths,
    referralRequests,
    requestReferral,
    highlightedAgentId,
  } = useAppState();

  const [view, setView] = useState<"map" | "tracker">("map");

  const activeReferral =
    referralPaths.find((r) => r.jobId === selectedJobId) ?? referralPaths[0];
  const isHighlighted = highlightedAgentId === "agent_referral";

  return (
    <section
      id="agent-card-agent_referral"
      data-agent-id="agent_referral"
      data-locked="false"
      className="li-card p-6 rounded-2xl min-w-0 overflow-hidden flex flex-col justify-between gap-5 transition-all duration-200"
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
            <Route className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Warm-Referral Pathfinding
              </h2>
              <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
                B3
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Visual trust bridge into hiring pods · auto-seeds Messaging
            </p>
          </div>
        </div>
      </div>

      {/* Role Selector Dropdown + View Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 min-w-0">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <CompanyLogoBadge company={activeReferral.targetCompany} size="sm" />
          <select
            aria-label="Select Target Role for Referral"
            value={activeReferral.jobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            data-testid="referral-role-select"
            className="h-10 min-w-0 w-full flex-1 truncate rounded-xl border px-3 text-sm font-semibold outline-none"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.company} — {j.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setView("map")}
            className="h-9 rounded-full px-3 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor:
                view === "map"
                  ? "var(--accent-tint)"
                  : "var(--bg-surface-subtle)",
              color:
                view === "map"
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            Bridge Map
          </button>
          <button
            type="button"
            onClick={() => setView("tracker")}
            className="h-9 rounded-full px-3 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor:
                view === "tracker"
                  ? "var(--accent-tint)"
                  : "var(--bg-surface-subtle)",
              color:
                view === "tracker"
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
            }}
          >
            Sent ({referralRequests.length})
          </button>
        </div>
      </div>

      {view === "map" ? (
        <div className="space-y-5">
          {/* Visual 3-Node Horizontal Avatar Bridge Diagram */}
          <div
            data-testid="visual-3-node-bridge"
            className="li-card-subtle p-5 flex items-center justify-between gap-2"
          >
            {/* Node 1: You */}
            <div className="flex flex-col items-center text-center gap-1.5 min-w-[72px]">
              <UserAvatar name={profileData.name} role={profileData.role} size="md" />
              <span
                className="text-xs font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                You
              </span>
              <span
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                30d Notice
              </span>
            </div>

            <div className="flex flex-col items-center flex-1 min-w-[24px]">
              <span
                className="text-xs font-bold"
                style={{ color: "var(--accent-primary)" }}
              >
                {activeReferral.degree}
              </span>
              <div className="flex items-center w-full mt-1">
                <div
                  className="h-0.5 flex-1"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                />
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent-primary)" }}
                />
              </div>
            </div>

            {/* Node 2: Insider Bridge + Warmth Ring */}
            <div className="flex flex-col items-center text-center gap-1.5">
              <div className="flex items-center gap-2">
                <UserAvatar
                  name={activeReferral.bridgeName}
                  role={activeReferral.bridgeRole}
                  size="md"
                />
                <MatchScoreRing
                  percent={activeReferral.warmthScore}
                  size={48}
                />
              </div>
              <span
                className="text-xs font-bold truncate max-w-[130px]"
                style={{ color: "var(--text-primary)" }}
              >
                {activeReferral.bridgeName}
              </span>
              <span
                className="text-xs truncate max-w-[130px]"
                style={{ color: "var(--status-success-text)" }}
              >
                {activeReferral.replyLikelihood}
              </span>
            </div>

            <div className="flex flex-col items-center flex-1 min-w-[24px]">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                Pod
              </span>
              <div className="flex items-center w-full mt-1">
                <div
                  className="h-0.5 flex-1"
                  style={{ backgroundColor: "var(--border-subtle)" }}
                />
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--text-secondary)" }}
                />
              </div>
            </div>

            {/* Node 3: Target Hiring Manager / Company */}
            <div className="flex flex-col items-center text-center gap-1.5 min-w-[78px]">
              <CompanyLogoBadge
                company={activeReferral.targetCompany}
                size="md"
              />
              <span
                className="text-xs font-bold truncate max-w-[90px]"
                style={{ color: "var(--text-primary)" }}
              >
                Hiring Mgr
              </span>
              <span
                className="text-xs truncate max-w-[90px]"
                style={{ color: "var(--text-secondary)" }}
              >
                {activeReferral.targetCompany}
              </span>
            </div>
          </div>

          {/* 2-Line Context Preview */}
          <p
            className="text-sm line-clamp-2"
            style={{ color: "var(--text-secondary)" }}
          >
            {activeReferral.draftNote}
          </p>

          {/* Primary h-11 CTA */}
          {activeReferral.requested ? (
            <Link
              href="/messaging"
              data-testid="referral-open-messaging-link"
              className="li-badge-success h-11 w-full inline-flex items-center justify-center gap-2 text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              Referral Sent · Open Draft in Messaging →
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => requestReferral(activeReferral.id)}
              data-testid="send-referral-ask-btn"
              className="li-btn-primary h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Request Referral ({activeReferral.bridgeName})
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3" data-testid="referral-tracker-list">
          {referralRequests.length === 0 ? (
            <div className="li-card-subtle p-6 text-center text-sm" style={{ color: "var(--text-secondary)" }}>
              No referral requests sent yet.
            </div>
          ) : (
            referralRequests.slice(0, 3).map((req) => (
              <div
                key={req.id}
                className="li-card-subtle flex items-center justify-between gap-3 p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CompanyLogoBadge company={req.targetCompany} size="sm" />
                  <div className="min-w-0">
                    <div
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {req.targetCompany} via {req.bridgeName}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: "var(--status-success-text)" }}
                    >
                      <CheckCircle2 className="inline h-3.5 w-3.5 mr-1" />
                      Warmth {req.warmthScore}% · Draft ready
                    </div>
                  </div>
                </div>
                <Link
                  href="/messaging"
                  className="li-btn-secondary h-9 inline-flex items-center px-3.5 text-xs shrink-0"
                >
                  Open Draft
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
}
