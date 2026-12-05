"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  Bookmark,
  ChevronDown,
  Clock,
  Crown,
  IndianRupee,
  Lock,
  MessageCircle,
  Repeat2,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { CurationAgentCard } from "@/components/home/CurationAgentCard";
import { PublishingAgentCard } from "@/components/home/PublishingAgentCard";
import {
  PostMockVisual,
  ProfileBannerVisual,
  UserAvatar,
} from "@/components/visuals/MockVisuals";

function pickPostVisual(
  category: string,
  idx: number
): "fintech-chart" | "saas-metrics" | "ai-agent-flow" {
  const c = category.toLowerCase();
  if (c.includes("fintech")) return "fintech-chart";
  if (c.includes("saas")) return "saas-metrics";
  if (c.includes("ai")) return "ai-agent-flow";
  return idx % 2 === 0 ? "fintech-chart" : "saas-metrics";
}

export default function HomePage() {
  const {
    mode,
    setMode,
    profileData,
    feedPosts,
    curationViewMode,
    toggleLikeFeedPost,
    earnedBadges,
    searchQuery,
  } = useAppState();

  const [showAllPosts, setShowAllPosts] = useState(false);
  const [expandedPostIds, setExpandedPostIds] = useState<Record<string, boolean>>({});
  const isPremium = mode === "premium";

  const filteredPosts = feedPosts.filter((p) => {
    if (curationViewMode === "high-signal" && p.isAiSlop) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.content.toLowerCase().includes(q) ||
      p.authorName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  // Strict Anti-Overload Cap: 2 posts by default on /
  const displayedPosts = showAllPosts
    ? filteredPosts
    : filteredPosts.slice(0, 2);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT RAIL (lg:col-span-3): Compact Visual Profile Card */}
      <aside className="lg:col-span-3 space-y-6">
        <div
          className="li-card rounded-2xl overflow-hidden"
          data-testid="home-profile-sidebar"
        >
          <ProfileBannerVisual theme={mode} compact />
          <div className="p-6 pt-0">
            <div className="relative z-10 -mt-9 mb-3 flex items-end justify-between">
              <UserAvatar
                name={profileData.name}
                role={profileData.role}
                size="lg"
                className="ring-4 ring-white"
              />
              <span className="li-badge px-2.5 py-1 text-xs">
                {profileData.positioningScore}% SEO
              </span>
            </div>

            <Link
              href="/profile"
              className="text-lg font-semibold hover:underline block"
              style={{ color: "var(--text-primary)" }}
            >
              {profileData.name}
            </Link>
            <p
              data-testid="home-sidebar-headline"
              className="mt-1 text-[13px] leading-snug line-clamp-2"
              style={{ color: "var(--text-secondary)" }}
            >
              {profileData.headline}
            </p>

            {/* 2 Big Visual Stat Tiles */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="li-card-subtle p-3">
                <div
                  className="inline-flex items-center gap-1 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  Notice
                </div>
                <div
                  data-testid="home-sidebar-notice"
                  className="mt-1 text-sm font-extrabold"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {profileData.noticePeriodDays === 0
                    ? "Immediate"
                    : `${profileData.noticePeriodDays} Days`}
                </div>
              </div>
              <div className="li-card-subtle p-3">
                <div
                  className="inline-flex items-center gap-1 text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <IndianRupee className="h-3.5 w-3.5" />
                  Target
                </div>
                <div
                  className="mt-1 text-sm font-extrabold truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  {profileData.expectedCtcRange}
                </div>
              </div>
            </div>

            {/* Earned Skill-Proof Icon Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {earnedBadges.slice(0, 2).map((b) => (
                <Link
                  key={b.id}
                  href="/profile"
                  className="li-badge-success inline-flex items-center gap-1 px-2.5 py-1 text-xs"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span className="truncate max-w-[140px]">{b.percentile}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Compact Premium Status Tile */}
        <div
          className="li-card p-6 rounded-2xl space-y-3"
          style={{
            borderColor: isPremium
              ? "var(--border-accent)"
              : "var(--premium-border)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-2 text-sm font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {isPremium ? (
                <Crown
                  className="h-4 w-4"
                  style={{ color: "var(--premium-accent)" }}
                />
              ) : (
                <Lock
                  className="h-4 w-4"
                  style={{ color: "var(--premium-accent)" }}
                />
              )}
              5 Premium Agents
            </span>
            <span
              className={`${
                isPremium ? "li-badge-success" : "li-badge-premium"
              } px-2.5 py-0.5 text-xs`}
            >
              {isPremium ? "Active" : "Locked"}
            </span>
          </div>
          {!isPremium && (
            <button
              type="button"
              onClick={() => setMode("premium")}
              className="li-btn-premium h-11 w-full inline-flex items-center justify-center gap-1.5 text-sm cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Unlock Premium
            </button>
          )}
        </div>
      </aside>

      {/* MAIN COLUMN (lg:col-span-9): Horizontal 2-Agent Deck + Vertical Airy Feed */}
      <div className="lg:col-span-9 flex flex-col gap-6">
        {/* TOP HORIZONTAL 2-COLUMN AGENT DECK (Both Visible Above the Fold) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <CurationAgentCard />
          <PublishingAgentCard />
        </div>

        {/* VERTICAL AIRY FEED (2 Posts Default + Show All Toggle) */}
        <div className="space-y-6" data-testid="home-feed-stream">
          {displayedPosts.map((post, idx) => {
            const expanded = expandedPostIds[post.id];
            return (
              <article
                key={post.id}
                data-post-id={post.id}
                data-ai-slop={post.isAiSlop ? "true" : "false"}
                className="li-card p-6 rounded-2xl space-y-4"
              >
                {/* Author Row + Max 2 Signal Pills */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <UserAvatar
                      name={post.authorName}
                      role={post.authorHeadline}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h3
                        className="text-base font-bold leading-snug truncate"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {post.authorName}
                      </h3>
                      <p
                        className="text-[13px] truncate"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {post.authorHeadline} · {post.timestamp}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`${
                      post.isAiSlop ? "li-badge-danger" : "li-badge"
                    } inline-flex items-center gap-1.5 px-3 py-1 text-xs shrink-0`}
                  >
                    {post.isAiSlop ? (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    {post.isAiSlop ? "AI Slop Flagged" : `Signal ${post.signalScore}%`}
                  </span>
                </div>

                {/* Concise 2-Line Body Copy with Optional Details Toggle */}
                <div className="space-y-1.5">
                  <p
                    className={`whitespace-pre-line text-sm leading-relaxed ${
                      expanded ? "" : "line-clamp-2"
                    }`}
                    style={{ color: "var(--text-primary)" }}
                  >
                    {post.content}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPostIds((prev) => ({
                        ...prev,
                        [post.id]: !prev[post.id],
                      }))
                    }
                    className="text-xs font-bold hover:underline cursor-pointer"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {expanded ? "Show less" : "Details"}
                  </button>
                </div>

                {/* Embedded 16:9 Self-Contained SVG Infographic */}
                {!post.isAiSlop && (
                  <PostMockVisual type={pickPostVisual(post.category, idx)} />
                )}

                {/* Oversized Clean Reaction Bar */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-4"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleLikeFeedPost(post.id)}
                      className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold cursor-pointer transition-colors"
                      style={{
                        backgroundColor: post.likedByMe
                          ? "var(--accent-tint)"
                          : "var(--bg-surface-subtle)",
                        color: post.likedByMe
                          ? "var(--accent-primary)"
                          : "var(--text-primary)",
                      }}
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </button>
                    <span
                      className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium"
                      style={{
                        backgroundColor: "var(--bg-surface-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      {post.comments}
                    </span>
                    <span
                      className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium"
                      style={{
                        backgroundColor: "var(--bg-surface-subtle)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Repeat2 className="h-4 w-4" />
                      {post.reposts}
                    </span>
                  </div>

                  <span
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    {post.category}
                  </span>
                </div>
              </article>
            );
          })}

          {/* Show All (N) Progressive Disclosure Button */}
          {filteredPosts.length > 2 && (
            <div className="flex justify-center">
              <button
                type="button"
                data-testid="show-all-posts-btn"
                onClick={() => setShowAllPosts((v) => !v)}
                className="li-btn-secondary inline-flex h-11 items-center gap-2 px-6 text-sm cursor-pointer"
              >
                <span>
                  {showAllPosts
                    ? "Show fewer posts"
                    : `Show all (${filteredPosts.length})`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showAllPosts ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
