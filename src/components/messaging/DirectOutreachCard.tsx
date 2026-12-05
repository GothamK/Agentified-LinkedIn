"use client";

import React, { useEffect, useState } from "react";
import {
  Award,
  BarChart3,
  CheckCircle2,
  Crown,
  ListChecks,
  Lock,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { LockedVisualPreview } from "@/components/visuals/MockVisuals";

const PROSPECTS = [
  {
    id: "pros-razorpay",
    name: "Vikramaditya Sen",
    initials: "VS",
    role: "VP Product · Checkout & UPI",
    company: "Razorpay",
  },
  {
    id: "pros-zeta",
    name: "Siddharth Menon",
    initials: "SM",
    role: "Principal PM · Banking Stack",
    company: "Zeta",
  },
  {
    id: "pros-atlassian",
    name: "Rohan Chatterjee",
    initials: "RC",
    role: "Group PM · Jira Cloud",
    company: "Atlassian India",
  },
];

interface DirectOutreachCardProps {
  onInMailSent?: (threadId: string) => void;
}

export function DirectOutreachCard({ onInMailSent }: DirectOutreachCardProps) {
  const {
    mode,
    setMode,
    earnedBadges,
    profileData,
    sendPremiumInMail,
    highlightedAgentId,
  } = useAppState();

  const [prospectId, setProspectId] = useState(PROSPECTS[0].id);
  const [view, setView] = useState<"draft" | "sequence" | "odds">("draft");
  const [draftText, setDraftText] = useState("");
  const [sentToast, setSentToast] = useState(false);

  const prospect =
    PROSPECTS.find((p) => p.id === prospectId) ?? PROSPECTS[0];
  const isLocked = mode === "free";
  const isHighlighted = highlightedAgentId === "agent_outreach";
  const topBadge = earnedBadges[0];
  const replyOdds = Math.min(91, 78 + (topBadge ? 7 : 0));

  useEffect(() => {
    const first = prospect.name.split(" ")[0];
    const proof = topBadge
      ? ` Attached my ${topBadge.percentile} (${topBadge.title}) Skill-Proof.`
      : "";
    setDraftText(
      `Hi ${first} — exploring L6 PM roles at ${prospect.company} (${profileData.noticePeriodDays}d notice, +3.8% UPI checkout lift & 124% NRR).${proof} Open to a 10-min chat?`
    );
  }, [prospect, topBadge, profileData.noticePeriodDays]);

  // =========================================================================
  // FREE MODE: CLEAN ENLARGED LOCKED GOLD CARD
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id="agent-card-agent_outreach"
        data-agent-id="agent_outreach"
        data-locked="true"
        className="li-card-premium-locked p-6 rounded-2xl space-y-5 transition-all duration-200"
        style={{
          boxShadow: isHighlighted
            ? "0 0 0 2px var(--premium-highlight)"
            : undefined,
        }}
      >
        <div className="flex items-start gap-3.5">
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
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                Direct Outreach Agent
              </h2>
              <span className="li-badge-premium inline-flex items-center gap-1 px-2.5 py-0.5 text-xs">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Executive InMail drafts, 3-touch sequences &amp; reply-rate audits
            </p>
          </div>
        </div>

        <LockedVisualPreview type="outreach" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            Auto-inject Skill-Proofs into Hiring Manager InMails for 85% reply odds.
          </p>
          <button
            type="button"
            onClick={() => setMode("premium")}
            data-testid="unlock-agent_outreach"
            className="li-btn-premium h-11 inline-flex items-center justify-center gap-2 px-5 text-sm cursor-pointer shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            Unlock in Premium Mode
          </button>
        </div>
      </section>
    );
  }

  // =========================================================================
  // PREMIUM MODE: AIRY DOCKED OUTREACH AGENT
  // =========================================================================
  return (
    <section
      id="agent-card-agent_outreach"
      data-agent-id="agent_outreach"
      data-locked="false"
      className="li-card p-6 rounded-2xl space-y-4 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : "var(--border-accent)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Header + Prospect Picker */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: "var(--premium-gradient)",
              color: "var(--text-on-accent)",
            }}
          >
            <Mail className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2
              className="text-lg font-semibold leading-snug"
              style={{ color: "var(--text-primary)" }}
            >
              Direct Outreach Agent
            </h2>
            <p
              className="text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {replyOdds}% predicted reply · IST 10:05 AM window
            </p>
          </div>
        </div>

        <select
          aria-label="Target Hiring Manager"
          value={prospectId}
          onChange={(e) => setProspectId(e.target.value)}
          className="h-10 rounded-xl border px-3 text-sm font-semibold outline-none"
          style={{
            backgroundColor: "var(--bg-surface-subtle)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-primary)",
          }}
        >
          {PROSPECTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.company})
            </option>
          ))}
        </select>
      </div>

      {/* Concise Icon-Led Tabs: Draft | Sequence | Reply Odds */}
      <div className="flex items-center gap-2">
        {[
          { id: "draft" as const, label: "Draft", icon: Sparkles },
          { id: "sequence" as const, label: "Sequence", icon: ListChecks },
          { id: "odds" as const, label: "Reply Odds", icon: BarChart3 },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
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
        {topBadge && (
          <span className="li-badge-success ml-auto hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-xs">
            <Award className="h-3.5 w-3.5" />
            {topBadge.percentile} Injected
          </span>
        )}
      </div>

      {view === "draft" && (
        <div className="space-y-3">
          <textarea
            rows={2}
            value={draftText}
            onChange={(e) => setDraftText(e.target.value)}
            className="w-full rounded-xl border p-3.5 text-sm leading-relaxed outline-none"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <div className="flex items-center justify-between gap-2">
            {sentToast ? (
              <span
                data-testid="inmail-sent-banner"
                className="inline-flex items-center gap-1.5 text-sm font-bold"
                style={{ color: "var(--status-success-text)" }}
              >
                <CheckCircle2 className="h-4 w-4" />
                Sent &amp; added to Inbox!
              </span>
            ) : (
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Under 65 words · executive mobile optimized
              </span>
            )}
            <button
              type="button"
              data-testid="send-inmail-btn"
              onClick={() => {
                const id = sendPremiumInMail({
                  recipientName: prospect.name,
                  recipientInitials: prospect.initials,
                  recipientRole: prospect.role,
                  company: prospect.company,
                  goal: "Hiring Manager Pitch",
                  text: draftText,
                  replyRatePrediction: `${replyOdds}% predicted reply`,
                });
                onInMailSent?.(id);
                setSentToast(true);
                setTimeout(() => setSentToast(false), 3000);
              }}
              className="li-btn-premium h-11 inline-flex items-center gap-2 px-5 text-sm cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send InMail
            </button>
          </div>
        </div>
      )}

      {view === "sequence" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
          {[
            { step: "Day 0", title: "Skill-Proof InMail", lift: "54% reply" },
            { step: "Day 3", title: "2-Bullet Case Nudge", lift: "+21% lift" },
            { step: "Day 7", title: "Graceful Closeout", lift: `${replyOdds}% total` },
          ].map((t) => (
            <div key={t.step} className="li-card-subtle p-3.5 space-y-1">
              <div className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                {t.step}
              </div>
              <div className="font-bold" style={{ color: "var(--text-primary)" }}>
                {t.title}
              </div>
              <span className="li-badge-success inline-block px-2 py-0.5 text-xs">
                {t.lift}
              </span>
            </div>
          ))}
        </div>
      )}

      {view === "odds" && (
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Reply Odds", val: `${replyOdds}%` },
            { label: "Length Score", val: "96/100" },
            { label: "30d Notice Hook", val: "+14%" },
          ].map((m) => (
            <div key={m.label} className="li-card-subtle p-3.5">
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                {m.label}
              </div>
              <div className="mt-1 text-lg font-extrabold" style={{ color: "var(--accent-primary)" }}>
                {m.val}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
