"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Network,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { NetworkSegment } from "@/types/agents";
import {
  CompanyLogoBadge,
  UserAvatar,
} from "@/components/visuals/MockVisuals";

const SEGMENTS: Array<{ id: "All" | NetworkSegment; label: string }> = [
  { id: "All", label: "All" },
  { id: "Target Company Insiders", label: "Insiders" },
  { id: "Alumni (IIM / IIT / Past Orgs)", label: "Alumni" },
  { id: "Hiring Managers", label: "Hiring Mgrs" },
];

export function GraphExpansionCard() {
  const {
    networkConnections,
    connectWithPeer,
    searchQuery,
    highlightedAgentId,
  } = useAppState();

  const [segment, setSegment] = useState<"All" | NetworkSegment>("All");
  const [showAll, setShowAll] = useState<boolean>(false);

  const isHighlighted = highlightedAgentId === "agent_graph";

  const filtered = networkConnections.filter((c) => {
    const matchesSeg = segment === "All" || c.segment === segment;
    const matchesSearch =
      !searchQuery.trim() ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeg && matchesSearch;
  });

  // Anti-Overload Cap: 3 connection targets by default + "Show all (N)"
  const displayed = showAll ? filtered : filtered.slice(0, 3);

  return (
    <section
      id="agent-card-agent_graph"
      data-agent-id="agent_graph"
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
      <div className="flex items-start gap-3.5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--accent-primary)",
            color: "var(--text-on-accent)",
          }}
        >
          <Network className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h2
              className="text-lg font-semibold leading-snug truncate"
              style={{ color: "var(--text-primary)" }}
            >
              Graph Expansion Agent
            </h2>
            <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
              Free
            </span>
          </div>
          <p
            className="mt-0.5 text-sm truncate"
            style={{ color: "var(--text-secondary)" }}
          >
            Connect with target insiders to strengthen referral bridges
          </p>
        </div>
      </div>

      {/* Segment Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {SEGMENTS.map((seg) => {
          const active = segment === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSegment(seg.id)}
              className="h-9 rounded-full px-3.5 text-xs font-bold cursor-pointer transition-colors"
              style={{
                backgroundColor: active
                  ? "var(--accent-primary)"
                  : "var(--bg-surface-subtle)",
                color: active
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
              }}
            >
              {seg.label}
            </button>
          );
        })}
      </div>

      {/* 3 Enlarged Connection Cards */}
      <div className="space-y-3" data-testid="network-connections-list">
        {displayed.map((person) => (
          <div
            key={person.id}
            data-connection-id={person.id}
            className="li-card-subtle p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <UserAvatar name={person.name} role={person.role} size="md" />
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h3
                    className="text-sm font-bold truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {person.name}
                  </h3>
                  <CompanyLogoBadge company={person.company} size="sm" />
                </div>
                <p
                  className="text-[13px] truncate"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {person.role}
                </p>
                <span className="li-badge inline-block px-2.5 py-0.5 text-xs">
                  {person.degree} · {person.mutualCount} mutuals
                </span>
              </div>
            </div>

            {person.connected ? (
              <span className="li-badge-success inline-flex h-10 items-center gap-1.5 px-3.5 text-xs shrink-0">
                <UserCheck className="h-4 w-4" />
                Connected
              </span>
            ) : (
              <button
                type="button"
                onClick={() => connectWithPeer(person.id)}
                data-testid={`connect-btn-${person.id}`}
                className="li-btn-primary inline-flex h-10 items-center gap-1.5 px-4 text-sm cursor-pointer shrink-0"
              >
                <UserPlus className="h-4 w-4" />
                Connect
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Show All (N) Toggle */}
      {filtered.length > 3 && (
        <button
          type="button"
          data-testid="show-all-connections-btn"
          onClick={() => setShowAll((v) => !v)}
          className="li-btn-secondary h-11 w-full inline-flex items-center justify-center gap-1.5 text-sm cursor-pointer"
        >
          <span>
            {showAll ? "Show top 3" : `Show all (${filtered.length})`}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              showAll ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </section>
  );
}
