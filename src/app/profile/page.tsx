"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarCheck,
  Clock,
  IndianRupee,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { IdentityAgentCard } from "@/components/profile/IdentityAgentCard";
import {
  ProfileBannerVisual,
  UserAvatar,
} from "@/components/visuals/MockVisuals";

const NOTICE_OPTIONS = [
  { days: 0, label: "Immediate" },
  { days: 30, label: "30d" },
  { days: 60, label: "60d" },
  { days: 90, label: "90d" },
];

export default function ProfilePage() {
  const {
    mode,
    profileData,
    earnedBadges,
    hasBookableSessionBadge,
    storefrontGmvInr,
    updateProfileLogistics,
  } = useAppState();

  return (
    <div className="space-y-6">
      {/* FULL-WIDTH VISUAL HERO CARD */}
      <div className="li-card rounded-2xl overflow-hidden">
        <ProfileBannerVisual theme={mode} />
        <div className="p-6 pt-0 space-y-4">
          <div className="relative z-10 -mt-11 flex flex-wrap items-end justify-between gap-4">
            <UserAvatar
              name={profileData.name}
              role={profileData.role}
              size="lg"
              className="ring-4 ring-white"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              {hasBookableSessionBadge && (
                <Link
                  href="/companies"
                  data-testid="profile-book-1on1-badge"
                  className="li-btn-premium h-10 inline-flex items-center gap-1.5 px-4 text-sm"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book 1:1 Session
                </Link>
              )}
              <span className="li-badge-success inline-flex h-10 items-center gap-1.5 px-4 text-xs">
                <ShieldCheck className="h-4 w-4" />
                {earnedBadges.length} Verified Proof
                {earnedBadges.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1
              className="text-2xl font-extrabold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {profileData.name}
            </h1>
            <p
              data-testid="profile-live-headline"
              className="text-base font-medium leading-snug line-clamp-2"
              style={{ color: "var(--text-primary)" }}
            >
              {profileData.headline}
            </p>
          </div>

          {/* 3 Clean Icon Logistics Pills + Quick Notice Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="li-badge inline-flex items-center gap-1.5 px-3 py-1.5 text-xs">
                <Clock className="h-3.5 w-3.5" />
                {profileData.noticePeriodDays === 0
                  ? "Immediate Notice"
                  : `${profileData.noticePeriodDays}-Day Notice`}
              </span>
              <span className="li-badge inline-flex items-center gap-1 px-3 py-1.5 text-xs">
                <IndianRupee className="h-3.5 w-3.5" />
                {profileData.expectedCtcRange} Target
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--bg-surface-subtle)",
                  color: "var(--text-secondary)",
                }}
              >
                <MapPin className="h-3.5 w-3.5" />
                Hyderabad, India
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {NOTICE_OPTIONS.map((opt) => (
                <button
                  key={opt.days}
                  type="button"
                  data-testid={`notice-opt-${opt.days}`}
                  onClick={() =>
                    updateProfileLogistics({ noticePeriodDays: opt.days })
                  }
                  className="h-8 rounded-full px-3 text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor:
                      profileData.noticePeriodDays === opt.days
                        ? "var(--accent-primary)"
                        : "var(--bg-surface-subtle)",
                    color:
                      profileData.noticePeriodDays === opt.days
                        ? "var(--text-on-accent)"
                        : "var(--text-secondary)",
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HORIZONTAL 2-COLUMN ACTION ROW: Identity Agent + Verified Credentials & Storefront */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <IdentityAgentCard />

        {/* Verified Skill-Proof & Bookable Storefront Visual Showcase */}
        <section
          className="li-card p-6 rounded-2xl flex flex-col justify-between gap-5"
          data-testid="verified-skill-proof-shelf"
        >
          <div className="flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--status-success-bg)",
                color: "var(--status-success-text)",
              }}
            >
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--text-primary)" }}
              >
                Verified Proofs &amp; Advisory
              </h2>
              <p
                className="mt-0.5 text-sm"
                style={{ color: "var(--text-secondary)" }}
              >
                Tamper-proof skill badges &amp; 1:1 consultant storefront
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {earnedBadges.slice(0, 3).map((badge) => (
              <div
                key={badge.id}
                className="li-card-subtle flex items-center justify-between gap-3 p-3.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0"
                    style={{ color: "var(--status-success-text)" }}
                  />
                  <div className="min-w-0">
                    <div
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {badge.title}
                    </div>
                    <div
                      className="text-xs truncate"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      +{badge.boostPercent}% match · {badge.issuedAt}
                    </div>
                  </div>
                </div>
                <span className="li-badge-success px-2.5 py-1 text-xs shrink-0">
                  {badge.percentile}
                </span>
              </div>
            ))}

            <div className="li-card-subtle flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3">
                <CalendarCheck
                  className="h-5 w-5 shrink-0"
                  style={{ color: "var(--accent-primary)" }}
                />
                <div>
                  <div
                    className="text-sm font-bold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    1:1 Paid Advisory Storefront
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    ₹{storefrontGmvInr.toLocaleString("en-IN")} Escrow GMV
                  </div>
                </div>
              </div>
              <Link
                href="/companies"
                className="text-xs font-bold hover:underline"
                style={{ color: "var(--accent-primary)" }}
              >
                Manage →
              </Link>
            </div>
          </div>

          <Link
            href="/jobs"
            data-testid="earn-skill-proof-cta"
            className="li-btn-secondary h-11 w-full inline-flex items-center justify-center gap-2 text-sm"
          >
            <span>Earn a Verified Skill-Proof Badge</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>

      {/* Compact Experience Summary */}
      <div className="li-card p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-2">
          <Briefcase
            className="h-5 w-5"
            style={{ color: "var(--accent-primary)" }}
          />
          <h2
            className="text-lg font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Experience ({profileData.experienceYears} Yrs)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profileData.experience.map((exp) => (
            <div key={exp.id} className="li-card-subtle p-4 space-y-1.5">
              <h3
                className="text-sm font-bold"
                style={{ color: "var(--text-primary)" }}
              >
                {exp.role}
              </h3>
              <p
                className="text-xs font-bold"
                style={{ color: "var(--accent-primary)" }}
              >
                {exp.company} · {exp.period}
              </p>
              <p
                className="text-[13px] leading-relaxed line-clamp-2"
                style={{ color: "var(--text-secondary)" }}
              >
                {exp.bullets[0]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
