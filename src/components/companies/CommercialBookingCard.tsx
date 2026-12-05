"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Crown,
  IndianRupee,
  Lock,
  Megaphone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { LockedVisualPreview } from "@/components/visuals/MockVisuals";

const BUDGET_TIERS = [
  { inr: 2500, label: "₹2,500", leads: 14, calls: 3 },
  { inr: 7500, label: "₹7,500", leads: 44, calls: 9 },
  { inr: 15000, label: "₹15,000", leads: 96, calls: 21 },
];

export function CommercialBookingCard() {
  const {
    mode,
    setMode,
    storefrontPackages,
    storefrontGmvInr,
    hasBookableSessionBadge,
    simulateStorefrontBooking,
    feedPosts,
    boostedCampaigns,
    launchPostBoostCampaign,
    highlightedAgentId,
  } = useAppState();

  const [tab, setTab] = useState<"storefront" | "booster">("storefront");
  const [selectedPostId, setSelectedPostId] = useState<string>(
    feedPosts[0]?.id ?? ""
  );
  const [budgetInr, setBudgetInr] = useState<number>(7500);
  const [statusToast, setStatusToast] = useState<string | null>(null);

  const isLocked = mode === "free";
  const isHighlighted = highlightedAgentId === "agent_commercial";
  const netPayoutInr = Math.round(storefrontGmvInr * 0.9);
  const activeTier =
    BUDGET_TIERS.find((b) => b.inr === budgetInr) ?? BUDGET_TIERS[1];

  // =========================================================================
  // FREE MODE: CLEAN ENLARGED LOCKED GOLD CARD
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id="agent-card-agent_commercial"
        data-agent-id="agent_commercial"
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
                Commercial &amp; Booking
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
              1:1 INR advisory escrow &amp; outcome-priced post boosters
            </p>
          </div>
        </div>

        <LockedVisualPreview type="commercial" />

        <div className="space-y-3">
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            Unlock ₹42,000/mo advisory storefront &amp; B2B ICP post boosters in INR.
          </p>
          <button
            type="button"
            onClick={() => setMode("premium")}
            data-testid="unlock-agent_commercial"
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
  // PREMIUM MODE: DUAL-TAB MONETIZATION WORKSTATION
  // =========================================================================
  return (
    <section
      id="agent-card-agent_commercial"
      data-agent-id="agent_commercial"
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
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: "var(--premium-gradient)",
              color: "var(--text-on-accent)",
            }}
          >
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Commercial &amp; Booking
              </h2>
              <span className="li-badge-premium px-2 py-0.5 text-xs shrink-0">
                Premium
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              Escrow GMV ₹{storefrontGmvInr.toLocaleString("en-IN")} · Net ₹
              {netPayoutInr.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>

      {/* Dual Tabs */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          data-testid="commercial-tab-storefront"
          onClick={() => setTab("storefront")}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              tab === "storefront"
                ? "var(--accent-primary)"
                : "var(--bg-surface-subtle)",
            color:
              tab === "storefront"
                ? "var(--text-on-accent)"
                : "var(--text-secondary)",
          }}
        >
          <Wallet className="h-3.5 w-3.5" />
          1:1 Storefront
        </button>
        <button
          type="button"
          data-testid="commercial-tab-booster"
          onClick={() => setTab("booster")}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold cursor-pointer"
          style={{
            backgroundColor:
              tab === "booster"
                ? "var(--accent-primary)"
                : "var(--bg-surface-subtle)",
            color:
              tab === "booster"
                ? "var(--text-on-accent)"
                : "var(--text-secondary)",
          }}
        >
          <Megaphone className="h-3.5 w-3.5" />
          Post Booster ({boostedCampaigns.length})
        </button>
      </div>

      {statusToast && (
        <div
          className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold"
          style={{
            backgroundColor: "var(--status-success-bg)",
            borderColor: "var(--status-success-border)",
            color: "var(--status-success-text)",
          }}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span className="truncate">{statusToast}</span>
        </div>
      )}

      {tab === "storefront" ? (
        <div className="space-y-3">
          {storefrontPackages.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className="li-card-subtle p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div
                  className="text-sm font-bold truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {pkg.title}
                </div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {pkg.priceDisplay} · {pkg.durationMins}m · {pkg.bookingsCount} booked
                </div>
              </div>
              <button
                type="button"
                data-testid={`simulate-booking-${pkg.id}`}
                onClick={() => {
                  simulateStorefrontBooking(pkg.id);
                  setStatusToast(
                    `Booked ${pkg.priceDisplay} · "Book 1:1" live on /profile`
                  );
                  setTimeout(() => setStatusToast(null), 3200);
                }}
                className="li-btn-premium h-10 inline-flex items-center gap-1.5 px-3.5 text-xs cursor-pointer shrink-0"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                Test Book
              </button>
            </div>
          ))}
          {hasBookableSessionBadge && (
            <Link
              href="/profile"
              className="text-xs font-bold hover:underline block text-right"
              style={{ color: "var(--status-success-text)" }}
            >
              ✓ &ldquo;Book 1:1 Session&rdquo; active on /profile →
            </Link>
          )}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const postId = selectedPostId || feedPosts[0]?.id;
            if (!postId) return;
            launchPostBoostCampaign({
              postId,
              icpTarget: "VP Product & Founders • Bengaluru/Hyderabad",
              budgetInr: activeTier.inr,
              projectedLeads: activeTier.leads,
              projectedBookedCalls: activeTier.calls,
            });
            setStatusToast(
              `Launched ${activeTier.label} boost · Est. ${activeTier.leads} ICP leads`
            );
            setTimeout(() => setStatusToast(null), 3200);
          }}
          className="space-y-4"
        >
          <select
            aria-label="Select post to boost"
            value={selectedPostId}
            onChange={(e) => setSelectedPostId(e.target.value)}
            className="h-10 w-full rounded-xl border px-3 text-sm outline-none"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          >
            {feedPosts
              .filter((p) => !p.isAiSlop)
              .slice(0, 4)
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.isUserPost ? "★ " : ""}
                  {p.content.slice(0, 56)}...
                </option>
              ))}
          </select>

          <div className="grid grid-cols-3 gap-2.5">
            {BUDGET_TIERS.map((tier) => (
              <button
                key={tier.inr}
                type="button"
                onClick={() => setBudgetInr(tier.inr)}
                className="rounded-xl border p-3 text-left cursor-pointer"
                style={{
                  backgroundColor:
                    budgetInr === tier.inr
                      ? "var(--accent-tint)"
                      : "var(--bg-surface-subtle)",
                  borderColor:
                    budgetInr === tier.inr
                      ? "var(--accent-primary)"
                      : "var(--border-subtle)",
                }}
              >
                <div
                  className="text-sm font-extrabold inline-flex items-center"
                  style={{ color: "var(--text-primary)" }}
                >
                  <IndianRupee className="h-3.5 w-3.5" />
                  {tier.inr.toLocaleString("en-IN")}
                </div>
                <div
                  className="mt-1 text-xs font-bold"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {tier.leads} leads
                </div>
              </button>
            ))}
          </div>

          <button
            type="submit"
            data-testid="launch-post-boost-btn"
            className="li-btn-premium h-11 w-full inline-flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            Launch {activeTier.label} Boost ({activeTier.calls} Calls Est.)
          </button>
        </form>
      )}
    </section>
  );
}
