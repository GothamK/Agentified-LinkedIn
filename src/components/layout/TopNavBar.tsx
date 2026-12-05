"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Building2,
  Home,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { AppRoute } from "@/types/agents";

interface NavTab {
  href: AppRoute;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  hasPremium?: boolean;
}

export function TopNavBar() {
  const pathname = usePathname();
  const {
    mode,
    setMode,
    profileData,
    searchQuery,
    setSearchQuery,
    applications,
    outreachThreads,
    referralPaths,
  } = useAppState();

  const isPremium = mode === "premium";
  const unreadMessages = outreachThreads.filter(
    (m) => m.unread || m.status === "Draft Ready"
  ).length;
  const openReferrals = referralPaths.filter((r) => !r.requested).length;

  const navTabs: NavTab[] = [
    { href: "/", label: "Home", shortLabel: "Home", icon: Home },
    {
      href: "/jobs",
      label: "Jobs",
      shortLabel: "Jobs",
      icon: Briefcase,
      badge: applications.length,
      hasPremium: true,
    },
    {
      href: "/network",
      label: "My Network",
      shortLabel: "Network",
      icon: Users,
      badge: openReferrals,
    },
    {
      href: "/circles",
      label: "Circles",
      shortLabel: "Circles",
      icon: ShieldCheck,
    },
    {
      href: "/messaging",
      label: "Messaging",
      shortLabel: "Messaging",
      icon: MessageSquare,
      badge: unreadMessages,
      hasPremium: true,
    },
    {
      href: "/companies",
      label: "Companies & Business",
      shortLabel: "Companies",
      icon: Building2,
      hasPremium: true,
    },
  ];

  const isProfileActive = pathname === "/profile";

  return (
    <header
      className="sticky top-0 z-40 w-full border-b transition-colors duration-200"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* LEFT: LinkedIn "in" Brand Badge + Global Search */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-md text-lg font-black tracking-tighter shadow-xs transition-all duration-200"
              style={{
                background: "var(--brand-logo-bg)",
                color: "var(--text-on-accent)",
              }}
              aria-label="LinkedIn Agentified Home"
            >
              in
            </div>
            <div className="hidden xl:flex flex-col leading-none">
              <span
                className="text-[13px] font-extrabold tracking-tight"
                style={{ color: "var(--text-primary)" }}
              >
                LinkedIn
              </span>
              <span
                className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider"
                style={{ color: "var(--accent-primary)" }}
              >
                <Sparkles className="h-2.5 w-2.5" />
                {isPremium ? "Premium Gold" : "Agent-First"}
              </span>
            </div>
          </Link>

          <div className="relative hidden xl:block w-48">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: "var(--text-secondary)" }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search jobs, CTC, signals..."
              className="h-9 w-full rounded-md border pl-8 pr-3 text-xs outline-none transition-colors"
              style={{
                backgroundColor: "var(--bg-surface-subtle)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            />
          </div>
        </div>

        {/* CENTER: 6 Primary Nav Tabs + Profile Avatar Link */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar"
        >
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="relative flex h-16 min-w-[54px] md:min-w-[64px] lg:min-w-[70px] xl:min-w-[80px] flex-col items-center justify-center gap-0.5 px-1.5 text-xs font-medium transition-colors shrink-0"
                style={{
                  color: active ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                <div className="relative">
                  <Icon
                    className={`h-[19px] w-[19px] ${
                      active ? "stroke-[2.3]" : "stroke-[1.75]"
                    }`}
                  />
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span
                      className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold"
                      style={{
                        backgroundColor: "var(--notif-dot-bg)",
                        color: "var(--text-on-accent)",
                      }}
                    >
                      {tab.badge}
                    </span>
                  )}
                  {tab.hasPremium && !isPremium && (
                    <span
                      title="Contains Premium Agents"
                      className="absolute -left-2 -top-1 h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: "var(--premium-highlight)",
                        boxShadow: "0 0 0 2px var(--bg-surface)",
                      }}
                    />
                  )}
                </div>
                <span className="hidden xl:inline whitespace-nowrap">
                  {tab.label}
                </span>
                <span className="xl:hidden whitespace-nowrap">
                  {tab.shortLabel}
                </span>
                {active && (
                  <span
                    className="absolute bottom-0 left-1 right-1 h-[2.5px] rounded-t-full transition-colors"
                    style={{ backgroundColor: "var(--accent-primary)" }}
                  />
                )}
              </Link>
            );
          })}

          {/* Profile Avatar Link (/profile) */}
          <Link
            href="/profile"
            className="relative flex h-16 min-w-[56px] sm:min-w-[64px] flex-col items-center justify-center gap-0.5 px-1.5 text-xs font-medium transition-colors shrink-0"
            style={{
              color: isProfileActive
                ? "var(--text-primary)"
                : "var(--text-secondary)",
            }}
          >
            <div
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold transition-colors"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--text-on-accent)",
              }}
            >
              {profileData.initials}
            </div>
            <span>Me</span>
            {isProfileActive && (
              <span
                className="absolute bottom-0 left-1 right-1 h-[2.5px] rounded-t-full"
                style={{ backgroundColor: "var(--accent-primary)" }}
              />
            )}
          </Link>
        </nav>

        {/* RIGHT: Prominent Animated [ Free LinkedIn | ✨ Premium ] Pill Switch */}
        <div className="flex items-center shrink-0">
          <div
            role="group"
            aria-label="Switch between Free LinkedIn and LinkedIn Premium"
            className="relative inline-flex items-center rounded-full border p-0.5 transition-all duration-200"
            style={{
              backgroundColor: "var(--bg-surface-subtle)",
              borderColor: isPremium
                ? "var(--premium-border)"
                : "var(--border-subtle)",
            }}
          >
            <button
              type="button"
              onClick={() => setMode("free")}
              data-testid="mode-toggle-free"
              className="rounded-full px-2.5 sm:px-3 py-1 text-[11px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: !isPremium
                  ? "var(--accent-primary)"
                  : "transparent",
                color: !isPremium
                  ? "var(--text-on-accent)"
                  : "var(--text-secondary)",
              }}
            >
              Free LinkedIn
            </button>
            <button
              type="button"
              onClick={() => setMode("premium")}
              data-testid="mode-toggle-premium"
              className="inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3 py-1 text-[11px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={{
                background: isPremium
                  ? "var(--premium-gradient)"
                  : "transparent",
                color: isPremium
                  ? "var(--text-on-accent)"
                  : "var(--premium-accent)",
              }}
            >
              <Sparkles className="h-3 w-3" />
              <span>Premium</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
