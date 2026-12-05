"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Award,
  Briefcase,
  Calculator,
  ChevronDown,
  ChevronUp,
  Compass,
  Crown,
  Filter,
  Lock,
  Mail,
  Megaphone,
  PenTool,
  Route,
  Send,
  Sparkles,
  Trash2,
  User,
  Users,
  Zap,
} from "lucide-react";
import { AGENT_DEFINITIONS, ROUTE_AGENTS } from "@/data/seedData";
import { useAppState } from "@/context/AppStateContext";
import { AgentId, AppRoute } from "@/types/agents";
import { VisualMiniStepper } from "@/components/visuals/MockVisuals";

interface GuidedFlow {
  id: string;
  title: string;
  subtitle: string;
  steps: {
    label: string;
    route: AppRoute;
    agentId: AgentId;
    prompt: string;
    preselectJobId?: string;
    preselectCompanyId?: string;
  }[];
}

const GUIDED_FLOWS: GuidedFlow[] = [
  {
    id: "flow-job-seeker",
    title: "Job Seeker Power Loop",
    subtitle: "Discovery → Telemetry → Skill-Proof → Referral → Apply",
    steps: [
      {
        label: "1. Discovery",
        route: "/jobs",
        agentId: "agent_role_discovery",
        prompt: "Which India PM roles best match my ₹44–48 LPA target and 30-day notice?",
      },
      {
        label: "2. Telemetry",
        route: "/jobs",
        agentId: "agent_telemetry",
        prompt: "Check if Atlassian role is a ghost job",
        preselectJobId: "job-atlassian",
      },
      {
        label: "3. Skill-Proof",
        route: "/jobs",
        agentId: "agent_skill_proof",
        prompt: "Launch the B2B SaaS Metrics & SQL Debugging Skill-Proof micro-simulation",
      },
      {
        label: "4. Referral",
        route: "/network",
        agentId: "agent_referral",
        prompt: "Find a warm referral for Razorpay",
        preselectJobId: "job-razorpay",
      },
      {
        label: "5. Apply",
        route: "/jobs",
        agentId: "agent_application",
        prompt: "Prepare a tailored application packet for Zeta Lead PM",
        preselectJobId: "job-zeta",
      },
    ],
  },
  {
    id: "flow-salary-dd",
    title: "Salary & Company Due Diligence",
    subtitle: "Peer Circle → Employer Intel → Direct Outreach",
    steps: [
      {
        label: "1. Peer Circle",
        route: "/circles",
        agentId: "agent_peer_circle",
        prompt: "Decode a ₹45 LPA offer into monthly in-hand under India New Tax Regime",
      },
      {
        label: "2. Company Intel",
        route: "/companies",
        agentId: "agent_employer_intel",
        prompt: "Check Razorpay salary bands, headcount velocity and attrition",
        preselectCompanyId: "comp-razorpay",
      },
      {
        label: "3. Outreach",
        route: "/messaging",
        agentId: "agent_outreach",
        prompt: "Send InMail to hiring manager at Razorpay with Skill-Proof attached",
      },
    ],
  },
  {
    id: "flow-creator-consultant",
    title: "Creator to Consultant Loop",
    subtitle: "Curation → Publishing → Storefront & Ad Boost",
    steps: [
      {
        label: "1. Curation",
        route: "/",
        agentId: "agent_curation",
        prompt: "Filter AI slop from my feed",
      },
      {
        label: "2. Publishing",
        route: "/",
        agentId: "agent_publishing",
        prompt: "Draft a contrarian PM post on India PM hiring reality",
      },
      {
        label: "3. Monetize",
        route: "/companies",
        agentId: "agent_commercial",
        prompt: "Boost my post and check 1:1 consultation storefront GMV",
      },
    ],
  },
];

interface QuickChip {
  label: string;
  prompt: string;
  agentId: AgentId;
  isPremiumAgent: boolean;
  icon: React.ComponentType<{ className?: string }>;
  targetRoute?: AppRoute;
  preselectJobId?: string;
}

function getRouteChips(route: AppRoute): QuickChip[] {
  switch (route) {
    case "/":
      return [
        {
          label: "Filter AI Slop",
          prompt: "Filter AI slop from my feed",
          agentId: "agent_curation",
          isPremiumAgent: false,
          icon: Filter,
        },
        {
          label: "Draft Contrarian Post",
          prompt: "Draft a contrarian PM post on India PM hiring reality",
          agentId: "agent_publishing",
          isPremiumAgent: false,
          icon: PenTool,
        },
        {
          label: "Market Intel Digest",
          prompt: "Show India fintech and B2B SaaS hiring digest",
          agentId: "agent_curation",
          isPremiumAgent: false,
          icon: Compass,
        },
      ];
    case "/jobs":
      return [
        {
          label: "Atlassian Ghost Risk",
          prompt: "Check if Atlassian role is a ghost job",
          agentId: "agent_telemetry",
          isPremiumAgent: true,
          icon: Activity,
          preselectJobId: "job-atlassian",
        },
        {
          label: "Razorpay Warm Path",
          prompt: "Find a warm referral for Razorpay",
          agentId: "agent_referral",
          isPremiumAgent: false,
          icon: Route,
          targetRoute: "/network",
          preselectJobId: "job-razorpay",
        },
        {
          label: "3-Min Skill Proof",
          prompt: "Launch the B2B SaaS Metrics & SQL Debugging Skill-Proof micro-simulation",
          agentId: "agent_skill_proof",
          isPremiumAgent: true,
          icon: Award,
        },
      ];
    case "/network":
      return [
        {
          label: "Razorpay Referral Path",
          prompt: "Find a warm referral for Razorpay",
          agentId: "agent_referral",
          isPremiumAgent: false,
          icon: Route,
          preselectJobId: "job-razorpay",
        },
        {
          label: "Target Insiders",
          prompt: "Show Target Company Insiders and Hiring Managers at Zeta, Postman, and Atlassian",
          agentId: "agent_graph",
          isPremiumAgent: false,
          icon: Users,
        },
        {
          label: "Zeta Referral Draft",
          prompt: "Generate a warm referral request for Zeta Bengaluru Lead PM",
          agentId: "agent_referral",
          isPremiumAgent: false,
          icon: Send,
          preselectJobId: "job-zeta",
        },
      ];
    case "/circles":
      return [
        {
          label: "Decode ₹45L Offer",
          prompt: "Decode a ₹45 LPA offer into monthly in-hand under India New Tax Regime",
          agentId: "agent_peer_circle",
          isPremiumAgent: false,
          icon: Calculator,
        },
        {
          label: "Razorpay vs Zeta",
          prompt: "Summarize verified peer circle data on Razorpay vs Zeta L6 PM compensation",
          agentId: "agent_peer_circle",
          isPremiumAgent: false,
          icon: Compass,
        },
        {
          label: "Ask Anonymously",
          prompt: "Open anonymous question composer in Verified Peer Circles",
          agentId: "agent_peer_circle",
          isPremiumAgent: false,
          icon: Sparkles,
        },
      ];
    case "/messaging":
      return [
        {
          label: "Send Hiring InMail",
          prompt: "Send InMail to hiring manager at Razorpay with my Skill-Proof",
          agentId: "agent_outreach",
          isPremiumAgent: true,
          icon: Mail,
        },
        {
          label: "Check Razorpay CTC",
          prompt: "Check Razorpay salary bands and interview loop pass rates",
          agentId: "agent_employer_intel",
          isPremiumAgent: true,
          icon: Briefcase,
          targetRoute: "/companies",
        },
        {
          label: "Zeta Warm Path",
          prompt: "Generate a warm referral request for Zeta Bengaluru Lead PM",
          agentId: "agent_referral",
          isPremiumAgent: false,
          icon: Route,
          targetRoute: "/network",
          preselectJobId: "job-zeta",
        },
      ];
    case "/companies":
      return [
        {
          label: "Razorpay CTC Bands",
          prompt: "Check Razorpay salary bands, headcount velocity and attrition",
          agentId: "agent_employer_intel",
          isPremiumAgent: true,
          icon: Briefcase,
        },
        {
          label: "Boost My Post",
          prompt: "Boost my post to Bengaluru and Hyderabad VP Product & Founders",
          agentId: "agent_commercial",
          isPremiumAgent: true,
          icon: Megaphone,
        },
        {
          label: "Pitch Hiring VP",
          prompt: "Send InMail to hiring manager at Razorpay",
          agentId: "agent_outreach",
          isPremiumAgent: true,
          icon: Mail,
          targetRoute: "/messaging",
        },
      ];
    case "/profile":
      return [
        {
          label: "Optimize PM Headline",
          prompt: "Optimize my headline for Staff PM and L6 Fintech/SaaS recruiter searches",
          agentId: "agent_identity",
          isPremiumAgent: false,
          icon: User,
        },
        {
          label: "Upgrade Metrics",
          prompt: "Audit and upgrade my experience bullets with quantified impact metrics",
          agentId: "agent_identity",
          isPremiumAgent: false,
          icon: Sparkles,
        },
        {
          label: "Skill-Proof Audit",
          prompt: "Audit my Verified Skill-Proof credentials and positioning score",
          agentId: "agent_identity",
          isPremiumAgent: false,
          icon: Award,
        },
      ];
  }
}

export function BottomAgentChatBar() {
  const pathname = usePathname() as AppRoute;
  const router = useRouter();
  const {
    mode,
    setMode,
    activeRoute,
    chatDrawerOpen,
    setChatDrawerOpen,
    chatHistory,
    clearChatHistory,
    isCommandRunning,
    runAgentCommand,
    highlightAgent,
    setSelectedJobId,
    setSelectedCompanyId,
  } = useAppState();

  const [inputValue, setInputValue] = useState("");
  const [guidedFlowsOpen, setGuidedFlowsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const pageAgentIds = ROUTE_AGENTS[activeRoute] ?? ["agent_curation"];
  const pageAgents = pageAgentIds.map((id) => AGENT_DEFINITIONS[id]);
  const isPremium = mode === "premium";
  const quickChips = getRouteChips(activeRoute);

  useEffect(() => {
    if (scrollRef.current && chatDrawerOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, chatDrawerOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setGuidedFlowsOpen(false);
    runAgentCommand("auto", inputValue);
    setInputValue("");
  };

  const handleHandoff = (agentId: AgentId, route: AppRoute) => {
    highlightAgent(agentId);
    if (route !== pathname) {
      router.push(route);
    } else {
      document
        .getElementById(`agent-card-${agentId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleRunGuidedStep = (step: GuidedFlow["steps"][number]) => {
    setGuidedFlowsOpen(false);
    if (step.preselectJobId) setSelectedJobId(step.preselectJobId);
    if (step.preselectCompanyId) setSelectedCompanyId(step.preselectCompanyId);
    highlightAgent(step.agentId);
    runAgentCommand(step.agentId, step.prompt);
    if (step.route !== pathname) {
      router.push(step.route);
    } else {
      setTimeout(() => {
        document
          .getElementById(`agent-card-${step.agentId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    }
  };

  return (
    <div
      className="fixed bottom-4 left-1/2 z-50 w-[min(820px,calc(100vw-24px))] -translate-x-1/2"
      data-testid="bottom-agent-chat-bar"
    >
      {/* Guided Flows Popover */}
      {guidedFlowsOpen && (
        <div
          data-testid="guided-flows-popover"
          className="animate-slide-up mb-3 overflow-hidden rounded-2xl border backdrop-blur-xl"
          style={{
            backgroundColor: "var(--glass-bg)",
            borderColor: "var(--glass-border)",
            boxShadow: "var(--shadow-float)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-5 py-3"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="flex items-center gap-2">
              <Compass
                className="h-4 w-4"
                style={{ color: "var(--accent-primary)" }}
              />
              <span
                className="text-sm font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                Guided Flows
              </span>
            </div>
            <button
              type="button"
              onClick={() => setGuidedFlowsOpen(false)}
              className="text-xs font-semibold cursor-pointer"
              style={{ color: "var(--text-secondary)" }}
            >
              Close
            </button>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {GUIDED_FLOWS.map((flow) => (
              <div
                key={flow.id}
                className="li-card-subtle p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <h4
                    className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {flow.title}
                  </h4>
                  <p
                    className="text-xs line-clamp-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {flow.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {flow.steps.map((st, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleRunGuidedStep(st)}
                        className="rounded-full border px-2.5 py-0.5 text-xs font-medium cursor-pointer"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  data-testid={`start-${flow.id}`}
                  onClick={() => handleRunGuidedStep(flow.steps[0])}
                  className="li-btn-primary h-10 w-full inline-flex items-center justify-center gap-1.5 text-xs cursor-pointer"
                >
                  <span>Start Journey</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Glassmorphic Response Drawer */}
      {chatDrawerOpen && (
        <div
          data-testid="agent-chat-drawer"
          className="animate-slide-up mb-3 overflow-hidden rounded-2xl border backdrop-blur-xl"
          style={{
            backgroundColor: "var(--glass-bg)",
            borderColor: "var(--glass-border)",
            boxShadow: "var(--shadow-float)",
          }}
        >
          <div
            className="flex items-center justify-between border-b px-5 py-3"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--accent-primary)" }}
              />
              <span
                className="text-sm font-bold truncate"
                style={{ color: "var(--text-primary)" }}
              >
                Agent Command Drawer
              </span>
            </div>
            <div className="flex items-center gap-2">
              {chatHistory.length > 0 && (
                <button
                  type="button"
                  onClick={clearChatHistory}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold cursor-pointer"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setChatDrawerOpen(false)}
                data-testid="collapse-chat-drawer"
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <ChevronDown className="h-3.5 w-3.5" />
                Collapse
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="max-h-[340px] space-y-3 overflow-y-auto p-5"
          >
            {chatHistory.length === 0 ? (
              <p
                className="py-4 text-center text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Ask any of the 13 LinkedIn Agents or click a quick chip below.
              </p>
            ) : (
              chatHistory.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div
                        className="max-w-[82%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm font-medium"
                        style={{
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--text-on-accent)",
                        }}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                const agent = msg.agentId
                  ? AGENT_DEFINITIONS[msg.agentId]
                  : null;
                const doneSteps =
                  msg.executionSteps?.filter((s) => s.status === "done").length ??
                  3;
                const anyRunning =
                  msg.executionSteps?.some((s) => s.status === "running") ??
                  false;

                return (
                  <div
                    key={msg.id}
                    className="rounded-2xl border p-4 space-y-3"
                    style={{
                      backgroundColor: msg.lockedPremium
                        ? "var(--premium-surface)"
                        : "var(--bg-surface)",
                      borderColor: msg.lockedPremium
                        ? "var(--premium-border)"
                        : "var(--border-subtle)",
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {msg.lockedPremium ? (
                          <Lock
                            className="h-4 w-4"
                            style={{ color: "var(--premium-accent)" }}
                          />
                        ) : (
                          <Zap
                            className="h-4 w-4"
                            style={{ color: "var(--accent-primary)" }}
                          />
                        )}
                        <span
                          className="text-sm font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {agent?.name ?? "LinkedIn Agent"}
                        </span>
                      </div>
                      {msg.actionSummary && (
                        <span className="li-badge px-2.5 py-0.5 text-xs">
                          {msg.actionSummary}
                        </span>
                      )}
                    </div>

                    {!msg.lockedPremium && msg.executionSteps && (
                      <VisualMiniStepper
                        steps={["Scan", "Score", "Ready"]}
                        completedCount={doneSteps}
                        running={anyRunning}
                      />
                    )}

                    <div
                      className="whitespace-pre-line text-sm leading-relaxed"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {msg.content.split("**").map((part, idx) =>
                        idx % 2 === 1 ? (
                          <strong key={idx} className="font-bold">
                            {part}
                          </strong>
                        ) : (
                          <React.Fragment key={idx}>{part}</React.Fragment>
                        )
                      )}
                    </div>

                    {msg.lockedPremium && (
                      <button
                        type="button"
                        onClick={() => setMode("premium")}
                        data-testid="drawer-unlock-premium"
                        className="li-btn-premium inline-flex h-10 items-center gap-1.5 px-4 text-sm cursor-pointer"
                      >
                        <Crown className="h-4 w-4" />
                        Unlock in Premium Mode
                      </button>
                    )}

                    {msg.handoffs && msg.handoffs.length > 0 && (
                      <div
                        className="flex flex-wrap items-center gap-2 border-t pt-3"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        {msg.handoffs.slice(0, 2).map((h) => (
                          <button
                            key={h.agentId}
                            type="button"
                            onClick={() => handleHandoff(h.agentId, h.route)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold cursor-pointer"
                            style={{
                              backgroundColor: "var(--bg-surface-subtle)",
                              borderColor: "var(--border-accent)",
                              color: "var(--accent-primary)",
                            }}
                          >
                            <span>
                              Hand off to {AGENT_DEFINITIONS[h.agentId].shortName}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Airy Gemini-Style Floating Pill Bar */}
      <div
        className="rounded-2xl border p-3 backdrop-blur-xl transition-all duration-200"
        style={{
          backgroundColor: "var(--glass-bg)",
          borderColor: isPremium
            ? "var(--premium-border)"
            : "var(--glass-border)",
          boxShadow: "var(--shadow-float)",
        }}
      >
        {/* Icon-Led Quick Chips Row (Max 3 concise chips + Guided Flows) */}
        <div className="mb-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setGuidedFlowsOpen((v) => !v);
              setChatDrawerOpen(false);
            }}
            data-testid="guided-flows-btn"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: guidedFlowsOpen
                ? "var(--accent-primary)"
                : "var(--premium-surface)",
              borderColor: guidedFlowsOpen
                ? "var(--accent-primary)"
                : "var(--premium-border)",
              color: guidedFlowsOpen
                ? "var(--text-on-accent)"
                : "var(--premium-accent)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Guided Flows</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setChatDrawerOpen(!chatDrawerOpen);
              setGuidedFlowsOpen(false);
            }}
            data-testid="toggle-chat-drawer"
            className="li-badge inline-flex h-8 shrink-0 items-center gap-1 px-3 text-xs cursor-pointer"
          >
            <span>{pageAgents.length} Page Agents</span>
            {chatDrawerOpen ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" />
            )}
          </button>

          {quickChips.slice(0, 3).map((chip, idx) => {
            const ChipIcon = chip.icon;
            const chipLocked = chip.isPremiumAgent && !isPremium;
            return (
              <button
                key={idx}
                type="button"
                data-testid={`chat-chip-${idx}`}
                onClick={() => {
                  setGuidedFlowsOpen(false);
                  if (chip.preselectJobId) {
                    setSelectedJobId(chip.preselectJobId);
                  }
                  runAgentCommand(chip.agentId, chip.prompt);
                  if (chip.targetRoute && chip.targetRoute !== pathname) {
                    router.push(chip.targetRoute);
                  }
                }}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: chipLocked
                    ? "var(--premium-surface)"
                    : "var(--bg-surface)",
                  borderColor: chipLocked
                    ? "var(--premium-border)"
                    : "var(--border-subtle)",
                  color: chipLocked
                    ? "var(--premium-accent)"
                    : "var(--text-primary)",
                }}
              >
                {chipLocked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <ChipIcon className="h-3.5 w-3.5" />
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Enlarged h-12/h-14 Pill Input Row */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => {
              if (chatHistory.length > 0) setChatDrawerOpen(true);
            }}
            data-testid="chat-bar-input"
            placeholder={`Ask ${pageAgents
              .map((a) => a.shortName)
              .slice(0, 2)
              .join(" or ")} — or any of 13 agents...`}
            className="h-12 flex-1 rounded-full border px-5 text-sm outline-none transition-colors"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <button
            type="submit"
            disabled={isCommandRunning}
            data-testid="chat-bar-submit"
            className="li-btn-primary inline-flex h-12 items-center gap-2 px-5 text-sm cursor-pointer shrink-0 disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{isCommandRunning ? "Running" : "Ask"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
