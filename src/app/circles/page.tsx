"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  MessageSquare,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { PeerCircleAgentCard } from "@/components/circles/PeerCircleAgentCard";
import { CircleCategory } from "@/types/agents";
import {
  CompanyLogoBadge,
  UserAvatar,
} from "@/components/visuals/MockVisuals";

export default function CirclesPage() {
  const {
    circleThreads,
    upvoteCircleThread,
    searchQuery,
    companyIntel,
    setSelectedCompanyId,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CircleCategory
  >("All");
  const [showAllThreads, setShowAllThreads] = useState(false);

  const filteredThreads = circleThreads.filter((t) => {
    const matchesCat =
      selectedCategory === "All" || t.category === selectedCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.body.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Strict Anti-Overload Cap: 2 threads visible by default + "Show all (N)"
  const displayedThreads = showAllThreads
    ? filteredThreads
    : filteredThreads.slice(0, 2);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PeerCircleAgentCard
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Airy Vertical Reading Column */}
      <div className="space-y-6" data-testid="peer-circles-thread-list">
        {displayedThreads.map((thread) => (
          <article
            key={thread.id}
            data-thread-id={thread.id}
            className="li-card p-6 rounded-2xl space-y-4"
          >
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  name={thread.anonAuthorTitle}
                  variant="anonymous-mask"
                  size="sm"
                />
                <div className="min-w-0">
                  <div
                    className="text-sm font-bold truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {thread.anonAuthorTitle}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {thread.timestamp} · {thread.category}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CompanyLogoBadge company={thread.companyTag} size="sm" />
                <span className="li-badge-warning px-2.5 py-1 text-xs">
                  {thread.keyMetric}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                {thread.title}
              </h2>
              <p
                className="text-sm leading-relaxed line-clamp-2"
                style={{ color: "var(--text-secondary)" }}
              >
                {thread.body}
              </p>
            </div>

            {/* Latest Verified Peer Reply */}
            {thread.replies && thread.replies.length > 0 && (
              <div className="li-card-subtle p-4 space-y-1">
                <div
                  className="text-xs font-bold"
                  style={{ color: "var(--status-success-text)" }}
                >
                  {thread.replies[thread.replies.length - 1].anonAuthorTitle}
                </div>
                <p
                  className="text-[13px] line-clamp-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {thread.replies[thread.replies.length - 1].body}
                </p>
              </div>
            )}

            {/* Action Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => upvoteCircleThread(thread.id)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-bold cursor-pointer"
                  style={{
                    backgroundColor: thread.upvotedByMe
                      ? "var(--accent-tint)"
                      : "var(--bg-surface-subtle)",
                    color: thread.upvotedByMe
                      ? "var(--accent-primary)"
                      : "var(--text-primary)",
                  }}
                >
                  <ArrowUp className="h-4 w-4" />
                  {thread.upvotes}
                </button>
                <span
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--bg-surface-subtle)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <MessageSquare className="h-4 w-4" />
                  {thread.replies?.length ?? thread.repliesCount}
                </span>
              </div>

              <Link
                href="/companies"
                onClick={() => {
                  const match = companyIntel.find((c) =>
                    c.name
                      .toLowerCase()
                      .includes(thread.companyTag.toLowerCase())
                  );
                  if (match) setSelectedCompanyId(match.id);
                }}
                className="li-btn-secondary h-10 inline-flex items-center gap-1.5 px-4 text-xs"
              >
                <span>Check {thread.companyTag} Intel</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}

        {filteredThreads.length > 2 && (
          <div className="flex justify-center">
            <button
              type="button"
              data-testid="show-all-threads-btn"
              onClick={() => setShowAllThreads((v) => !v)}
              className="li-btn-secondary h-11 inline-flex items-center gap-2 px-6 text-sm cursor-pointer"
            >
              <span>
                {showAllThreads
                  ? "Show fewer threads"
                  : `Show all (${filteredThreads.length})`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showAllThreads ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
