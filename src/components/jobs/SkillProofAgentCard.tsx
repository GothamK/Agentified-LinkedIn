"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Crown,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  LockedVisualPreview,
  VisualMiniStepper,
} from "@/components/visuals/MockVisuals";

const SIM_QUESTIONS = [
  {
    id: "sql-q1",
    prompt:
      "Net Dollar Retention dropped 118% → 107% despite flat logo churn. Best SQL diagnostic?",
    options: [
      "Count landing pageviews by UTM source",
      "Segment expansion MRR vs. seat/usage contraction by enterprise tier",
      "Average support reply time on free trials",
    ],
    correctIndex: 1,
  },
  {
    id: "sql-q2",
    prompt:
      "Joining `orders` to `payment_attempts` inflated GMV 2.4x. Cleanest SQL fix?",
    options: [
      "Aggregate `payment_attempts` per `order_id` in a CTE before joining",
      "Add LIMIT 1000 to reduce totals",
      "Switch INNER JOIN to CROSS JOIN",
    ],
    correctIndex: 0,
  },
  {
    id: "sql-q3",
    prompt:
      "AI Copilot adopters renew +32% higher, but Day-14 activation is 21%. Top PM lever?",
    options: [
      "Add 6 extra onboarding tooltip popups",
      "Pre-populate 1 live ERP invoice flow so CFOs see audited ROI in 15 mins",
      "Gate preview behind an annual sales call",
    ],
    correctIndex: 1,
  },
];

export function SkillProofAgentCard() {
  const {
    mode,
    setMode,
    earnedBadges,
    awardSkillProofSimulation,
    highlightedAgentId,
  } = useAppState();

  const [simOpen, setSimOpen] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isScoring, setIsScoring] = useState(false);
  const [scoreStep, setScoreStep] = useState(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const isLocked = mode === "free";
  const isHighlighted = highlightedAgentId === "agent_skill_proof";
  const badgeId = "badge-b2b-sql-verified";
  const alreadyEarned = earnedBadges.some((b) => b.id === badgeId);
  const allAnswered = SIM_QUESTIONS.every((q) => answers[q.id] !== undefined);

  const handleSubmit = () => {
    if (!allAnswered || isScoring) return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setIsScoring(true);
    setScoreStep(0);
    const t1 = setTimeout(() => setScoreStep(1), 240);
    const t2 = setTimeout(() => setScoreStep(2), 520);
    const t3 = setTimeout(() => {
      setScoreStep(3);
      awardSkillProofSimulation({
        id: badgeId,
        title: "B2B Product & SQL",
        domain: "B2B SaaS & Analytics",
        percentile: "Top 6% Verified",
        score: 96,
        boostPercent: 10,
        targetCompanies: [
          "Razorpay",
          "Zeta",
          "HighRadius",
          "Postman",
          "Atlassian",
        ],
      });
      setIsScoring(false);
      setSimOpen(false);
    }, 840);
    timersRef.current.push(t1, t2, t3);
  };

  // =========================================================================
  // FREE MODE: HORIZONTAL COMPACT LOCKED GOLD CARD
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id="agent-card-agent_skill_proof"
        data-agent-id="agent_skill_proof"
        data-locked="true"
        className="li-card-premium-locked p-6 rounded-2xl transition-all duration-200"
        style={{
          boxShadow: isHighlighted
            ? "0 0 0 2px var(--premium-highlight)"
            : undefined,
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--premium-badge-bg)",
                color: "var(--premium-badge-text)",
              }}
            >
              <Lock className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  className="text-lg font-semibold leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  Verified Skill-Proof
                </h2>
                <span className="li-badge-premium inline-flex items-center gap-1 px-2 py-0.5 text-xs">
                  <Crown className="h-3 w-3" />
                  A2
                </span>
              </div>
              <p
                className="mt-1 text-sm line-clamp-2"
                style={{ color: "var(--text-secondary)" }}
              >
                Pass a 3-min B2B SQL micro-sim to boost role match +10%.
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <LockedVisualPreview type="skill-proof" />
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={() => setMode("premium")}
              data-testid="unlock-agent_skill_proof"
              className="li-btn-premium h-11 w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 text-sm cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Unlock Proof
            </button>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // PREMIUM MODE: HORIZONTAL VISUAL BANNER + EXPANDABLE 3-QUESTION MICRO-SIM
  // =========================================================================
  return (
    <section
      id="agent-card-agent_skill_proof"
      data-agent-id="agent_skill_proof"
      data-locked="false"
      className="li-card p-6 rounded-2xl space-y-5 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : "var(--border-accent)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Horizontal Summary Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
            style={{
              background: alreadyEarned
                ? "var(--status-success-bg)"
                : "var(--premium-gradient)",
              color: alreadyEarned
                ? "var(--status-success-text)"
                : "var(--text-on-accent)",
            }}
          >
            {alreadyEarned ? (
              <ShieldCheck className="h-6 w-6" />
            ) : (
              <Award className="h-6 w-6" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {alreadyEarned
                  ? "Top 6% Verified — B2B Product & SQL"
                  : "Verified Skill-Proof Assessment"}
              </h2>
              <span
                className={`${
                  alreadyEarned ? "li-badge-success" : "li-badge-premium"
                } px-2.5 py-0.5 text-xs`}
              >
                {alreadyEarned ? "+10% Boost Active" : "3 Min · +10% Match"}
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {alreadyEarned
                ? "Synced to Role Discovery rings, Applications & Profile credentials"
                : "B2B SaaS Metrics & SQL Debugging · Mints tamper-proof badge"}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {alreadyEarned ? (
            <Link
              href="/profile"
              data-testid="skill-proof-earned-card"
              className="li-btn-secondary h-11 inline-flex items-center gap-2 px-5 text-sm"
            >
              <span>View on Profile</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : simOpen ? (
            <button
              type="button"
              onClick={() => setSimOpen(false)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold cursor-pointer"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <X className="h-4 w-4" />
              Close
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSimOpen(true)}
              data-testid="start-skill-sim-btn"
              className="li-btn-premium h-11 inline-flex items-center gap-2 px-5 text-sm cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Start 3-Min Sim
            </button>
          )}
        </div>
      </div>

      {/* Expandable 3-Question Micro-Simulation */}
      {simOpen && !alreadyEarned && (
        <div
          className="space-y-4 border-t pt-5"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SIM_QUESTIONS.map((q, idx) => (
              <div key={q.id} className="li-card-subtle p-4 space-y-2.5">
                <p
                  className="text-[13px] font-bold leading-snug"
                  style={{ color: "var(--text-primary)" }}
                >
                  Q{idx + 1}. {q.prompt}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, optIdx) => {
                    const chosen = answers[q.id] === optIdx;
                    return (
                      <label
                        key={optIdx}
                        className="flex items-start gap-2 rounded-xl border p-2.5 text-xs cursor-pointer transition-colors"
                        style={{
                          backgroundColor: chosen
                            ? "var(--accent-tint)"
                            : "var(--bg-surface)",
                          borderColor: chosen
                            ? "var(--accent-primary)"
                            : "var(--border-subtle)",
                          color: "var(--text-primary)",
                        }}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          data-testid={`sim-q${idx + 1}-opt-${optIdx}`}
                          checked={chosen}
                          onChange={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className="mt-0.5"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {isScoring ? (
              <VisualMiniStepper
                steps={["Validate SQL", "Benchmark L6", "Mint Badge"]}
                completedCount={scoreStep}
                running={isScoring}
              />
            ) : (
              <span
                className="inline-flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                <CheckCircle2 className="h-4 w-4" />
                {SIM_QUESTIONS.filter((q) => answers[q.id] !== undefined).length}
                /3 answered
              </span>
            )}

            <button
              type="button"
              disabled={!allAnswered || isScoring}
              onClick={handleSubmit}
              data-testid="submit-skill-proof-btn"
              className="li-btn-premium h-11 inline-flex items-center gap-2 px-6 text-sm cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="h-4 w-4" />
              {isScoring ? "Scoring..." : "Submit & Mint Badge"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
