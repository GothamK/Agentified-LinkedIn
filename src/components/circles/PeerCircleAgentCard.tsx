"use client";

import React, { useMemo, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  IndianRupee,
  MessageSquarePlus,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { CircleCategory } from "@/types/agents";
import { UserAvatar } from "@/components/visuals/MockVisuals";

const CATEGORIES: Array<{ id: "All" | CircleCategory; label: string }> = [
  { id: "All", label: "All" },
  { id: "Compensation & Offers", label: "Comp" },
  { id: "Layoffs & Reorgs", label: "Layoffs" },
  { id: "Manager & Culture", label: "Culture" },
  { id: "Interview Debriefs", label: "Debriefs" },
];

function computeMonthlyInHand(lpa: number): number {
  const fixedAnnual = lpa * 100000 * 0.78;
  const taxable = Math.max(0, fixedAnnual - 96600);
  let tax = 0;
  const slabs: [number, number, number][] = [
    [400000, 800000, 0.05],
    [800000, 1200000, 0.1],
    [1200000, 1600000, 0.15],
    [1600000, 2000000, 0.2],
    [2000000, 2400000, 0.25],
    [2400000, Infinity, 0.3],
  ];
  for (const [low, high, rate] of slabs) {
    if (taxable > low) tax += (Math.min(taxable, high) - low) * rate;
  }
  const netAnnual = fixedAnnual - 45600 - Math.round(tax * 1.04);
  return Math.round(netAnnual / 12);
}

interface PeerCircleAgentCardProps {
  selectedCategory: "All" | CircleCategory;
  onSelectCategory: (cat: "All" | CircleCategory) => void;
}

export function PeerCircleAgentCard({
  selectedCategory,
  onSelectCategory,
}: PeerCircleAgentCardProps) {
  const {
    circleViewMode,
    setCircleViewMode,
    decoderCtcLpa,
    setDecoderCtcLpa,
    addCircleThread,
    highlightedAgentId,
  } = useAppState();

  const [askCompany, setAskCompany] = useState("Razorpay");
  const [askTitle, setAskTitle] = useState("");
  const [askBody, setAskBody] = useState("");
  const [posted, setPosted] = useState(false);

  const isHighlighted = highlightedAgentId === "agent_peer_circle";
  const monthlyInHand = useMemo(
    () => computeMonthlyInHand(decoderCtcLpa),
    [decoderCtcLpa]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askTitle.trim() || !askBody.trim()) return;
    addCircleThread({
      title: askTitle,
      body: askBody,
      companyTag: askCompany,
      circleName: "India Tech · Compensation & Offers",
      category: "Compensation & Offers",
      anonAuthorTitle: "Verified Senior PM • B2B SaaS • Hyderabad",
    });
    setAskTitle("");
    setAskBody("");
    setPosted(true);
    setCircleViewMode("threads");
    onSelectCategory("All");
    setTimeout(() => setPosted(false), 3200);
  };

  return (
    <section
      id="agent-card-agent_peer_circle"
      data-agent-id="agent_peer_circle"
      data-locked="false"
      className="li-card p-6 rounded-2xl space-y-5 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : "var(--border-subtle)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Top Compact Horizontal Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <UserAvatar
            name="Verified Senior PM"
            variant="anonymous-mask"
            size="md"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                Verified Peer Circles
              </h1>
              <span className="li-badge-success inline-flex items-center gap-1 px-2.5 py-0.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5" />
                Zero-PII Mask Active
              </span>
            </div>
            <p
              data-testid="active-verified-mask"
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Verified Senior PM • B2B SaaS • Hyderabad
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="circle-view-decoder"
            onClick={() =>
              setCircleViewMode(
                circleViewMode === "decoder" ? "threads" : "decoder"
              )
            }
            className="li-btn-secondary h-10 inline-flex items-center gap-1.5 px-4 text-sm cursor-pointer"
          >
            <Calculator className="h-4 w-4" />
            In-Hand Decoder
          </button>
          <button
            type="button"
            data-testid="circle-view-ask"
            onClick={() =>
              setCircleViewMode(circleViewMode === "ask" ? "threads" : "ask")
            }
            className="li-btn-primary h-10 inline-flex items-center gap-1.5 px-4 text-sm cursor-pointer"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Ask Anonymously
          </button>
        </div>
      </div>

      {/* Category Filter Row */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="h-9 rounded-full px-4 text-xs font-bold cursor-pointer transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--accent-primary)"
                  : "var(--bg-surface-subtle)",
                color: active
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {posted && (
        <div
          data-testid="anon-posted-banner"
          className="inline-flex items-center gap-2 text-sm font-bold"
          style={{ color: "var(--status-success-text)" }}
        >
          <CheckCircle2 className="h-4 w-4" />
          Posted anonymously — verified peers replying below!
        </div>
      )}

      {/* Expandable Offer & In-Hand Decoder */}
      {circleViewMode === "decoder" && (
        <div
          data-testid="offer-inhand-decoder"
          className="li-card-subtle p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              className="text-base font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              India New Tax Regime In-Hand Decoder
            </h2>
            <button
              type="button"
              onClick={() => setCircleViewMode("threads")}
              className="p-1 cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span style={{ color: "var(--text-secondary)" }}>Total CTC</span>
                <span style={{ color: "var(--accent-primary)" }}>
                  ₹{decoderCtcLpa} LPA
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={75}
                value={decoderCtcLpa}
                onChange={(e) => setDecoderCtcLpa(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="rounded-xl border p-4" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-accent)" }}>
              <div className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>
                Est. Monthly Fixed In-Hand (78% Base)
              </div>
              <div className="mt-1 text-2xl font-extrabold inline-flex items-center" style={{ color: "var(--accent-primary)" }}>
                <IndianRupee className="h-5 w-5" />
                {(monthlyInHand / 100000).toFixed(2)}L / mo
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Expandable Ask Anonymously Form */}
      {circleViewMode === "ask" && (
        <form
          onSubmit={handleSubmit}
          data-testid="ask-anonymously-form"
          className="li-card-subtle p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              Ask Verified Peers Anonymously
            </span>
            <select
              value={askCompany}
              onChange={(e) => setAskCompany(e.target.value)}
              className="h-9 rounded-lg border px-3 text-xs font-bold"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              {["Razorpay", "Zeta", "Atlassian", "HighRadius", "Postman"].map(
                (c) => (
                  <option key={c} value={c}>
                    Tag: {c}
                  </option>
                )
              )}
            </select>
          </div>
          <input
            type="text"
            required
            data-testid="anon-question-title"
            value={askTitle}
            onChange={(e) => setAskTitle(e.target.value)}
            placeholder="Question headline..."
            className="h-11 w-full rounded-xl border px-3.5 text-sm outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <textarea
            required
            rows={2}
            data-testid="anon-question-body"
            value={askBody}
            onChange={(e) => setAskBody(e.target.value)}
            placeholder="Add offer or culture context..."
            className="w-full rounded-xl border p-3.5 text-sm outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <button
            type="submit"
            data-testid="submit-anon-question-btn"
            className="li-btn-primary h-11 inline-flex items-center gap-2 px-5 text-sm cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Post with Verified Mask
          </button>
        </form>
      )}
    </section>
  );
}
