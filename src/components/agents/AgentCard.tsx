"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  Crown,
  Filter,
  GitBranch,
  Layers,
  Lock,
  Mail,
  Network,
  PenTool,
  Play,
  Route,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
  User,
  Zap,
} from "lucide-react";
import { AGENT_DEFINITIONS } from "@/data/seedData";
import { useAppState } from "@/context/AppStateContext";
import { AgentIconKey, AgentId, AppRoute } from "@/types/agents";
import {
  LockedVisualPreview,
  VisualMiniStepper,
} from "@/components/visuals/MockVisuals";

export type AgentCardViewMode = "brief" | "trace" | "scenarios" | "actions";

const ICON_MAP: Record<AgentIconKey, React.ComponentType<{ className?: string }>> = {
  filter: Filter,
  pen: PenTool,
  compass: Compass,
  send: Send,
  network: Network,
  route: Route,
  shield: ShieldCheck,
  user: User,
  activity: Activity,
  award: Award,
  mail: Mail,
  building: Building2,
  briefcase: Briefcase,
};

function mapPreviewType(
  agentId: AgentId
): "telemetry" | "skill-proof" | "outreach" | "intel" | "commercial" {
  if (agentId === "agent_telemetry") return "telemetry";
  if (agentId === "agent_skill_proof") return "skill-proof";
  if (agentId === "agent_outreach") return "outreach";
  if (agentId === "agent_employer_intel") return "intel";
  return "commercial";
}

interface AgentCardProps {
  agentId: AgentId;
  defaultView?: AgentCardViewMode;
  briefContent?: React.ReactNode;
  actionsContent?: React.ReactNode;
  actionBadge?: string;
}

export function AgentCard({
  agentId,
  defaultView = "brief",
  briefContent,
  actionsContent,
  actionBadge,
}: AgentCardProps) {
  const agent = AGENT_DEFINITIONS[agentId];
  const Icon = ICON_MAP[agent.icon];
  const router = useRouter();
  const pathname = usePathname();

  const { mode, setMode, highlightedAgentId, highlightAgent } = useAppState();

  const [activeView, setActiveView] = useState<AgentCardViewMode>(defaultView);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    agent.scenarios[0]?.id ?? ""
  );
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<number>(3);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const isPremiumAgent = agent.tier === "premium";
  const isLocked = isPremiumAgent && mode === "free";
  const isHighlighted = highlightedAgentId === agentId;

  const triggerStepTrace = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setActiveView("trace");
    setIsRunning(true);
    setCompletedSteps(0);
    const t1 = setTimeout(() => setCompletedSteps(1), 260);
    const t2 = setTimeout(() => setCompletedSteps(2), 540);
    const t3 = setTimeout(() => {
      setCompletedSteps(3);
      setIsRunning(false);
    }, 840);
    timersRef.current.push(t1, t2, t3);
  };

  const handleHandoff = (targetId: AgentId, route: AppRoute) => {
    highlightAgent(targetId);
    if (route !== pathname) {
      router.push(route);
    } else {
      document
        .getElementById(`agent-card-${targetId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // =========================================================================
  // ENLARGED, UNCLUTTERED LOCKED PREMIUM CARD (Phase 5 Scale Standard)
  // =========================================================================
  if (isLocked) {
    return (
      <section
        id={`agent-card-${agentId}`}
        data-agent-id={agentId}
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
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className="text-lg font-semibold leading-snug truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {agent.name}
              </h3>
              <span className="li-badge-premium inline-flex items-center gap-1 px-2.5 py-0.5 text-xs">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            </div>
            <p
              className="mt-1 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {agent.subtitle}
            </p>
          </div>
        </div>

        <LockedVisualPreview type={mapPreviewType(agentId)} />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p
            className="text-sm font-medium line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            {agent.valueCallout.split(".")[0]}.
          </p>
          <button
            type="button"
            onClick={() => setMode("premium")}
            data-testid={`unlock-${agentId}`}
            className="li-btn-premium inline-flex h-11 items-center justify-center gap-2 px-5 text-sm cursor-pointer shrink-0"
          >
            <Sparkles className="h-4 w-4" />
            Unlock in Premium Mode
          </button>
        </div>
      </section>
    );
  }

  // =========================================================================
  // ENLARGED UNLOCKED AGENT CARD (p-6, rounded-2xl, text-lg, h-11 CTAs)
  // =========================================================================
  const viewTabs: {
    id: AgentCardViewMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "brief", label: "Brief", icon: Layers },
    { id: "trace", label: "Trace", icon: Terminal },
    { id: "scenarios", label: "Scenarios", icon: GitBranch },
    { id: "actions", label: "Actions", icon: Zap },
  ];

  const activeScenario =
    agent.scenarios.find((s) => s.id === selectedScenarioId) ??
    agent.scenarios[0];

  return (
    <section
      id={`agent-card-${agentId}`}
      data-agent-id={agentId}
      data-locked="false"
      className="li-card p-6 rounded-2xl flex flex-col justify-between gap-5 transition-all duration-200"
      style={{
        borderColor: isHighlighted
          ? "var(--accent-primary)"
          : isPremiumAgent
          ? "var(--border-accent)"
          : "var(--border-subtle)",
        boxShadow: isHighlighted
          ? "0 0 0 2px var(--accent-primary)"
          : undefined,
      }}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              background: isPremiumAgent
                ? "var(--premium-gradient)"
                : "var(--accent-primary)",
              color: "var(--text-on-accent)",
            }}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {agent.name}
              </h3>
              <span
                className={`${
                  isPremiumAgent ? "li-badge-premium" : "li-badge"
                } px-2.5 py-0.5 text-xs`}
              >
                {isPremiumAgent ? "Premium" : "Free"}
              </span>
            </div>
            <p
              className="mt-0.5 text-sm truncate"
              style={{ color: "var(--text-secondary)" }}
            >
              {agent.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={triggerStepTrace}
          disabled={isRunning}
          className="li-btn-primary inline-flex h-10 items-center gap-1.5 px-4 text-sm cursor-pointer shrink-0 disabled:opacity-60"
        >
          {isRunning ? (
            <Activity className="h-4 w-4 animate-pulse-soft" />
          ) : (
            <Play className="h-3.5 w-3.5 fill-current" />
          )}
          <span>{isRunning ? "Running" : "Run"}</span>
        </button>
      </div>

      {/* View Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {viewTabs.map((tab) => {
          const TabIcon = tab.icon;
          const active = activeView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-colors cursor-pointer"
              style={{
                backgroundColor: active
                  ? "var(--accent-tint)"
                  : "var(--bg-surface-subtle)",
                color: active
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
              }}
            >
              <TabIcon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.id === "actions" && actionBadge && (
                <span className="li-badge px-2 py-0.5 text-xs">
                  {actionBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Body */}
      <div>
        {activeView === "brief" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {agent.previewMetrics.slice(0, 3).map((m, idx) => (
                <div key={idx} className="li-card-subtle px-3.5 py-3">
                  <div
                    className="text-xs font-medium truncate"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {m.label}
                  </div>
                  <div
                    className="mt-1 text-base font-bold truncate"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
            {briefContent}
          </div>
        )}

        {activeView === "trace" && (
          <div className="li-card-subtle p-4 space-y-3">
            <VisualMiniStepper
              steps={["Scan", "Score", "Ready"]}
              completedCount={completedSteps}
              running={isRunning}
            />
            <p
              className="text-sm line-clamp-2"
              style={{ color: "var(--text-secondary)" }}
            >
              {agent.defaultSteps[Math.min(2, Math.max(0, completedSteps - 1))]?.detail}
            </p>
          </div>
        )}

        {activeView === "scenarios" && activeScenario && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {agent.scenarios.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className="h-9 rounded-full px-3.5 text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor:
                      sc.id === activeScenario.id
                        ? "var(--accent-primary)"
                        : "var(--bg-surface-subtle)",
                    color:
                      sc.id === activeScenario.id
                        ? "var(--text-on-accent)"
                        : "var(--text-secondary)",
                  }}
                >
                  {sc.label}
                </button>
              ))}
            </div>
            <div className="li-card-subtle p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h4
                  className="text-sm font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {activeScenario.title}
                </h4>
                <span className="li-badge px-2.5 py-0.5 text-xs">
                  {activeScenario.metricBadge}
                </span>
              </div>
              <p
                className="text-sm line-clamp-2"
                style={{ color: "var(--text-secondary)" }}
              >
                {activeScenario.summary}
              </p>
            </div>
          </div>
        )}

        {activeView === "actions" && actionsContent}
      </div>

      {/* Compact Handoff Footer */}
      {agent.handoffs.length > 0 && (
        <div
          className="flex flex-wrap items-center gap-2 border-t pt-4"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {agent.handoffs.slice(0, 2).map((h) => (
            <button
              key={h.agentId}
              type="button"
              onClick={() => handleHandoff(h.agentId, h.route)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: "var(--bg-surface-subtle)",
                borderColor: "var(--border-subtle)",
                color: "var(--accent-primary)",
              }}
            >
              <span>{h.label}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
