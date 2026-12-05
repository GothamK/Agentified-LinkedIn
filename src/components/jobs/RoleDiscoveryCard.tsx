"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Compass,
  IndianRupee,
  MapPin,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import {
  CompanyLogoBadge,
  MatchScoreRing,
} from "@/components/visuals/MockVisuals";

function parseMinCtcLpa(ctcRangeLpa: string): number {
  const m = ctcRangeLpa.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 40;
}

export function RoleDiscoveryCard() {
  const {
    jobs,
    selectedJobId,
    setSelectedJobId,
    getJobMatchBreakdown,
    searchQuery,
    highlightedAgentId,
  } = useAppState();

  const [cityFilter, setCityFilter] = useState<
    "All" | "Bengaluru" | "Hyderabad" | "Remote"
  >("All");
  const [minCtc, setMinCtc] = useState<number>(0);
  const [showAllJobs, setShowAllJobs] = useState<boolean>(false);

  const isHighlighted = highlightedAgentId === "agent_role_discovery";

  const filteredJobs = useMemo(() => {
    return jobs
      .filter((job) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const hit =
            job.title.toLowerCase().includes(q) ||
            job.company.toLowerCase().includes(q) ||
            job.location.toLowerCase().includes(q);
          if (!hit) return false;
        }
        if (cityFilter === "Bengaluru" && job.hub !== "Bengaluru") return false;
        if (cityFilter === "Hyderabad" && job.hub !== "Hyderabad") return false;
        if (cityFilter === "Remote" && job.workMode !== "Remote India")
          return false;
        if (minCtc > 0 && parseMinCtcLpa(job.ctcRangeLpa) < minCtc) return false;
        return true;
      })
      .sort(
        (a, b) => getJobMatchBreakdown(b).total - getJobMatchBreakdown(a).total
      );
  }, [jobs, searchQuery, cityFilter, minCtc, getJobMatchBreakdown]);

  // Anti-Overload Cap: 3 visible job tiles by default + "Show all (N)"
  const displayedJobs = showAllJobs ? filteredJobs : filteredJobs.slice(0, 3);

  return (
    <section
      id="agent-card-agent_role_discovery"
      data-agent-id="agent_role_discovery"
      data-locked="false"
      className="li-card p-6 rounded-2xl flex flex-col gap-5 transition-all duration-200"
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
          <Compass className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h2
              className="text-lg font-semibold leading-snug truncate"
              style={{ color: "var(--text-primary)" }}
            >
              Role Discovery
            </h2>
            <span className="li-badge px-2.5 py-0.5 text-xs shrink-0">
              Free
            </span>
          </div>
          <p
            className="mt-0.5 text-sm truncate"
            style={{ color: "var(--text-secondary)" }}
          >
            Select a role to sync all agents
          </p>
        </div>
      </div>

      {/* Compact City & CTC Filter Row */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(["All", "Bengaluru", "Hyderabad", "Remote"] as const).map((c) => (
          <button
            key={c}
            type="button"
            data-testid={`job-filter-city-${c.toLowerCase()}`}
            onClick={() => setCityFilter(c)}
            className="h-8 rounded-full px-3 text-xs font-bold cursor-pointer transition-colors"
            style={{
              backgroundColor:
                cityFilter === c
                  ? "var(--accent-primary)"
                  : "var(--bg-surface-subtle)",
              color:
                cityFilter === c
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
            }}
          >
            {c}
          </button>
        ))}

        <select
          aria-label="Minimum CTC in LPA"
          value={minCtc}
          onChange={(e) => setMinCtc(Number(e.target.value))}
          className="h-8 rounded-full border px-2.5 text-xs font-bold outline-none ml-auto"
          style={{
            backgroundColor: "var(--bg-surface-subtle)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-primary)",
          }}
        >
          <option value={0}>Any CTC</option>
          <option value={44}>₹44L+</option>
          <option value={48}>₹48L+</option>
        </select>
      </div>

      {/* 3 Clean Enlarged Job Tiles */}
      <div className="space-y-3" data-testid="role-discovery-job-list">
        {displayedJobs.map((job) => {
          const selected = job.id === selectedJobId;
          const match = getJobMatchBreakdown(job);

          return (
            <button
              key={job.id}
              type="button"
              data-job-id={job.id}
              data-match-score={match.total}
              onClick={() => setSelectedJobId(job.id)}
              className="w-full rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3"
              style={{
                backgroundColor: selected
                  ? "var(--bg-surface-subtle)"
                  : "var(--bg-surface)",
                borderColor: selected
                  ? "var(--accent-primary)"
                  : "var(--border-subtle)",
                boxShadow: selected
                  ? "0 0 0 1px var(--accent-primary)"
                  : undefined,
              }}
            >
              <div className="flex items-start gap-3 min-w-0">
                <CompanyLogoBadge company={job.company} size="md" />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {job.company}
                    </span>
                    {job.applied && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: "var(--status-success-text)" }}
                      />
                    )}
                  </div>
                  <div
                    className="text-[13px] font-medium line-clamp-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {job.title}
                  </div>
                  {/* Max 2-3 Scannable Metric Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="li-badge inline-flex items-center gap-0.5 px-2 py-0.5 text-xs">
                      <IndianRupee className="h-3 w-3" />
                      {job.ctcRangeLpa.replace("₹", "")}
                    </span>
                    <span
                      className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--bg-surface-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <MapPin className="h-3 w-3" />
                      {job.hub}
                    </span>
                    {match.skillBoost > 0 && (
                      <span className="li-badge-success px-2 py-0.5 text-xs">
                        +{match.skillBoost}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <MatchScoreRing percent={match.total} size={54} />
            </button>
          );
        })}
      </div>

      {/* Show All (N) Progressive Disclosure Button */}
      {filteredJobs.length > 3 && (
        <button
          type="button"
          data-testid="show-all-jobs-btn"
          onClick={() => setShowAllJobs((v) => !v)}
          className="li-btn-secondary h-11 w-full inline-flex items-center justify-center gap-1.5 text-sm cursor-pointer"
        >
          <span>
            {showAllJobs
              ? "Show top 3 roles"
              : `Show all (${filteredJobs.length})`}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              showAllJobs ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </section>
  );
}
