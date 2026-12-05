"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Flame,
  PenTool,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { PublishingTone } from "@/types/agents";
import { VisualMiniStepper } from "@/components/visuals/MockVisuals";

interface DraftVariation {
  id: "A" | "B";
  label: string;
  saveRate: string;
  antiSlopScore: number;
  category: string;
  body: string;
}

const TOPIC_CHIPS = [
  { id: "B2B SaaS Retention Teardown", label: "SaaS Retention", icon: BarChart3 },
  { id: "India PM Hiring Reality", label: "PM Hiring", icon: Flame },
  { id: "UPI Checkout Conversion", label: "UPI Funnel", icon: TrendingUp },
];

const TONES: PublishingTone[] = ["Analytical", "Contrarian", "Storytelling"];

function buildVariations(
  topic: string,
  tone: PublishingTone
): [DraftVariation, DraftVariation] {
  const lower = topic.toLowerCase();
  if (lower.includes("hiring") || lower.includes("pm")) {
    return [
      {
        id: "A",
        label: "Draft A · Direct Signal",
        saveRate: "5.1% Save",
        antiSlopScore: 98,
        category: "India Tech Hiring",
        body:
          tone === "Contrarian"
            ? "Unpopular take on Bengaluru & Hyderabad Senior PM loops: rehearsed CIRCLES frameworks are getting rejected in Round 1. Hiring managers filter on real SQL funnel debugging, NRR ownership, and 30-day joinability."
            : "Data from Q4 India L6 PM loops: 30-day notice Senior PMs with one verified Skill-Proof see 2x faster hiring-manager callbacks than cold-applying to 60 evergreen listings.",
      },
      {
        id: "B",
        label: "Draft B · Debate Hook",
        saveRate: "4.4% Save",
        antiSlopScore: 96,
        category: "India Tech Hiring",
        body: "90-day notice periods and 5-round hypothetical case loops are costing India SaaS teams their best product builders. Verified 3-min scenario proofs + upfront INR CTC bands fix hiring speed overnight.",
      },
    ];
  }
  if (lower.includes("upi")) {
    return [
      {
        id: "A",
        label: "Draft A · Funnel Proof",
        saveRate: "4.9% Save",
        antiSlopScore: 98,
        category: "Fintech Product",
        body: "Across 1,400+ Indian merchants, cutting one redundant UPI Intent redirect lifted checkout completion +3.4%—beating two quarters of paid acquisition spend.",
      },
      {
        id: "B",
        label: "Draft B · Executive Brief",
        saveRate: "4.3% Save",
        antiSlopScore: 96,
        category: "Fintech Product",
        body: "In India fintech, checkout reliability IS growth strategy. Domain bank-BIN fallbacks + automated mandate retries recover 3–5% GMV quietly every month.",
      },
    ];
  }
  return [
    {
      id: "A",
      label: "Draft A · NRR Teardown",
      saveRate: "4.8% Save",
      antiSlopScore: 98,
      category: "B2B SaaS",
      body: "B2B SaaS Retention Teardown across 1,400+ accounts: replacing vanity activity emails with auditable ERP ROI digests lifted Net Dollar Retention from 109% to 124% in 3 quarters.",
    },
    {
      id: "B",
      label: "Draft B · Crisp Playbook",
      saveRate: "4.2% Save",
      antiSlopScore: 96,
      category: "B2B SaaS",
      body: "What drives 120%+ NRR in global-from-India SaaS right now: sub-15 min first-workflow activation, transparent usage metering, and CFO-ready quarterly impact proofs.",
    },
  ];
}

export function PublishingAgentCard() {
  const { publishFeedPost, highlightedAgentId, publishingPresetTrigger } =
    useAppState();

  const [selectedTopic, setSelectedTopic] = useState<string>(TOPIC_CHIPS[0].id);
  const [tone, setTone] = useState<PublishingTone>("Analytical");
  const [composerOpen, setComposerOpen] = useState<boolean>(false);
  const [isDrafting, setIsDrafting] = useState<boolean>(false);
  const [traceStage, setTraceStage] = useState<number>(3);
  const [variations, setVariations] = useState<[DraftVariation, DraftVariation]>(
    () => buildVariations(TOPIC_CHIPS[0].id, "Analytical")
  );
  const [selectedVarId, setSelectedVarId] = useState<"A" | "B">("A");
  const [publishedToast, setPublishedToast] = useState<boolean>(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const triggerDraft = (nextTopic: string, nextTone: PublishingTone) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setComposerOpen(true);
    setIsDrafting(true);
    setTraceStage(0);
    const t1 = setTimeout(() => setTraceStage(1), 220);
    const t2 = setTimeout(() => setTraceStage(2), 480);
    const t3 = setTimeout(() => {
      setTraceStage(3);
      setVariations(buildVariations(nextTopic, nextTone));
      setSelectedVarId("A");
      setIsDrafting(false);
    }, 760);
    timersRef.current.push(t1, t2, t3);
  };

  useEffect(() => {
    if (!publishingPresetTrigger) return;
    setSelectedTopic(publishingPresetTrigger.topic);
    setTone(publishingPresetTrigger.tone);
    triggerDraft(publishingPresetTrigger.topic, publishingPresetTrigger.tone);
  }, [publishingPresetTrigger]);

  const activeDraft =
    variations.find((v) => v.id === selectedVarId) ?? variations[0];
  const isHighlighted = highlightedAgentId === "agent_publishing";

  const handlePublish = () => {
    publishFeedPost(activeDraft.body, activeDraft.category);
    setPublishedToast(true);
    setComposerOpen(false);
    setTimeout(() => setPublishedToast(false), 3200);
  };

  return (
    <section
      id="agent-card-agent_publishing"
      data-agent-id="agent_publishing"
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
            <PenTool className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Thought-Leadership Agent
              </h2>
              <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
                Free
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Drafts zero-slop operator essays with predicted Save velocity
            </p>
          </div>
        </div>
        {composerOpen && (
          <button
            type="button"
            onClick={() => setComposerOpen(false)}
            className="p-1.5 rounded-lg cursor-pointer"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Collapse composer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 3 Icon Topic Chips (Compact Default Height) */}
      <div className="flex flex-wrap items-center gap-2">
        {TOPIC_CHIPS.map((chip) => {
          const Icon = chip.icon;
          const active = selectedTopic === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                setSelectedTopic(chip.id);
                if (composerOpen) triggerDraft(chip.id, tone);
              }}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--accent-tint)"
                  : "var(--bg-surface-subtle)",
                borderColor: active
                  ? "var(--accent-primary)"
                  : "var(--border-subtle)",
                color: active
                  ? "var(--accent-primary)"
                  : "var(--text-primary)",
              }}
            >
              <Icon className="h-4 w-4" />
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>

      {/* Expandable Drafting Workspace (Compact until Drafting) */}
      {composerOpen ? (
        <div className="space-y-4 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {TONES.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-testid={`tone-${t.toLowerCase()}`}
                  onClick={() => {
                    setTone(t);
                    triggerDraft(selectedTopic, t);
                  }}
                  className="h-9 rounded-full px-3 text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor:
                      tone === t
                        ? "var(--accent-primary)"
                        : "var(--bg-surface-subtle)",
                    color:
                      tone === t
                        ? "var(--text-on-accent)"
                        : "var(--text-secondary)",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <VisualMiniStepper
              steps={["Scan", "Score", "Ready"]}
              completedCount={traceStage}
              running={isDrafting}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {variations.map((v) => {
              const selected = v.id === selectedVarId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVarId(v.id)}
                  className="rounded-xl border p-3.5 text-left space-y-2 cursor-pointer transition-all"
                  style={{
                    backgroundColor: selected
                      ? "var(--bg-surface-subtle)"
                      : "var(--bg-surface)",
                    borderColor: selected
                      ? "var(--accent-primary)"
                      : "var(--border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="text-[13px] font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {v.label}
                    </span>
                    <span className="li-badge-success inline-flex items-center gap-1 px-2 py-0.5 text-xs">
                      <ShieldCheck className="h-3 w-3" />
                      {v.antiSlopScore}
                    </span>
                  </div>
                  <p
                    className="text-[13px] leading-relaxed line-clamp-3"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {v.body}
                  </p>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handlePublish}
            disabled={isDrafting}
            data-testid="publish-to-feed-btn"
            className="li-btn-primary h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            Publish to Feed ({activeDraft.saveRate})
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          {publishedToast ? (
            <span
              data-testid="publish-success-banner"
              className="inline-flex items-center gap-1.5 text-sm font-bold"
              style={{ color: "var(--status-success-text)" }}
            >
              <CheckCircle2 className="h-4 w-4" />
              Published live to Feed!
            </span>
          ) : (
            <span
              className="text-[13px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              98/100 Anti-Slop · 2 draft variants
            </span>
          )}
          <button
            type="button"
            onClick={() => triggerDraft(selectedTopic, tone)}
            data-testid="open-draft-post-btn"
            className="li-btn-primary inline-flex h-11 items-center gap-2 px-5 text-sm cursor-pointer shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            Draft Post
          </button>
        </div>
      )}
    </section>
  );
}
