"use client";

import React from "react";
import { AlertTriangle, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { AppMode } from "@/types/agents";

// ============================================================================
// 1. CompanyLogoBadge — Crisp self-contained geometric SVG brand tiles
// ============================================================================
export type KnownCompanyKey =
  | "razorpay"
  | "zeta"
  | "atlassian"
  | "highradius"
  | "postman"
  | "swiggy";

function normalizeCompany(company: string): KnownCompanyKey | "generic" {
  const c = company.toLowerCase();
  if (c.includes("razorpay")) return "razorpay";
  if (c.includes("zeta")) return "zeta";
  if (c.includes("atlassian")) return "atlassian";
  if (c.includes("highradius")) return "highradius";
  if (c.includes("postman")) return "postman";
  if (c.includes("swiggy")) return "swiggy";
  return "generic";
}

const COMPANY_SIZES = {
  sm: { box: "w-9 h-9 rounded-xl", svg: 22 },
  md: { box: "w-12 h-12 rounded-xl", svg: 28 },
  lg: { box: "w-14 h-14 rounded-2xl", svg: 32 },
};

const COMPANY_META: Record<
  KnownCompanyKey | "generic",
  { bg: string; fg: string; accent: string; label: string }
> = {
  razorpay: { bg: "#072654", fg: "#FFFFFF", accent: "#3395FF", label: "RZ" },
  zeta: { bg: "#4C1D95", fg: "#FFFFFF", accent: "#A78BFA", label: "ZT" },
  atlassian: { bg: "#0052CC", fg: "#FFFFFF", accent: "#4C9AFF", label: "AT" },
  highradius: { bg: "#0F766E", fg: "#FFFFFF", accent: "#5EEAD4", label: "HR" },
  postman: { bg: "#FF6C37", fg: "#FFFFFF", accent: "#FDBA74", label: "PM" },
  swiggy: { bg: "#EA580C", fg: "#FFFFFF", accent: "#FDE047", label: "SW" },
  generic: { bg: "#1E293B", fg: "#FFFFFF", accent: "#94A3B8", label: "IN" },
};

export function CompanyLogoBadge({
  company,
  size = "md",
  className = "",
}: {
  company: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const key = normalizeCompany(company);
  const meta = COMPANY_META[key];
  const dim = COMPANY_SIZES[size];

  return (
    <div
      title={company}
      data-visual="company-logo"
      data-company={key}
      style={{ backgroundColor: meta.bg }}
      className={`${dim.box} inline-flex shrink-0 items-center justify-center shadow-xs select-none ${className}`}
    >
      <svg
        width={dim.svg}
        height={dim.svg}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        {key === "razorpay" && (
          <>
            <path d="M18 5L11 27H16.5L23.5 5H18Z" fill={meta.accent} />
            <path d="M12.5 14L8 27H13L16 17.5L12.5 14Z" fill={meta.fg} />
          </>
        )}
        {key === "zeta" && (
          <>
            <path
              d="M7 9H25L12 23H25"
              stroke={meta.fg}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="9" r="2.5" fill={meta.accent} />
          </>
        )}
        {key === "atlassian" && (
          <>
            <path d="M11.5 16.5C10.8 15.6 9.5 15.8 9.1 16.8L5.5 25H13.5C14.3 25 14.9 24.3 14.8 23.5C14.5 20.8 13.3 18.4 11.5 16.5Z" fill={meta.accent} />
            <path d="M16.2 7.2C15.5 5.9 13.7 6.1 13.2 7.4L11.5 12C13.8 15.2 15.8 19.6 16.6 25H26.5L16.2 7.2Z" fill={meta.fg} />
          </>
        )}
        {key === "highradius" && (
          <>
            <circle cx="16" cy="16" r="9.5" stroke={meta.accent} strokeWidth="2.5" strokeDasharray="4 3" />
            <circle cx="16" cy="16" r="4.5" fill={meta.fg} />
          </>
        )}
        {key === "postman" && (
          <>
            <circle cx="16" cy="16" r="10" stroke={meta.fg} strokeWidth="2.5" />
            <path d="M12 19L20.5 11.5M20.5 11.5H15.5M20.5 11.5V16.5" stroke={meta.fg} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {key === "swiggy" && (
          <>
            <path d="M16 5C11 5 7.5 8.8 7.5 13.6C7.5 19.4 16 27 16 27C16 27 24.5 19.4 24.5 13.6C24.5 8.8 21 5 16 5Z" fill={meta.fg} />
            <path d="M13 13.5C13 11.8 14.3 10.5 16 10.5C17.7 10.5 19 11.8 19 13.5C19 15.2 17.7 16.5 16 16.5H13.5" stroke={meta.bg} strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
        {key === "generic" && (
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill={meta.fg}
            fontSize="12"
            fontWeight="800"
          >
            {company.slice(0, 2).toUpperCase()}
          </text>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 2. UserAvatar — Illustrated geometric SVG portrait or Shielded Anonymous Mask
// ============================================================================
const PORTRAIT_PALETTES = [
  { bg: "#DBEAFE", shirt: "#1D4ED8", skin: "#D99B6C", hair: "#1E293B" },
  { bg: "#FCE7F3", shirt: "#9D174D", skin: "#C8875B", hair: "#1F2937" },
  { bg: "#DCFCE7", shirt: "#047857", skin: "#D6976A", hair: "#111827" },
  { bg: "#FEF3C7", shirt: "#B45309", skin: "#BE7C4D", hair: "#27272A" },
  { bg: "#EDE9FE", shirt: "#6D28D9", skin: "#D4966A", hair: "#1E1B4B" },
];

function hashName(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

const AVATAR_SIZES = {
  sm: 40,
  md: 48,
  lg: 68,
};

export function UserAvatar({
  name,
  role,
  variant = "photo-style",
  size = "md",
  className = "",
}: {
  name: string;
  role?: string;
  variant?: "photo-style" | "anonymous-mask";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const px = AVATAR_SIZES[size];
  const palette = PORTRAIT_PALETTES[hashName(name) % PORTRAIT_PALETTES.length];
  const hasGlasses = hashName(name + (role ?? "")) % 2 === 0;

  if (variant === "anonymous-mask") {
    return (
      <div
        title={name}
        data-visual="user-avatar"
        data-variant="anonymous-mask"
        style={{ width: px, height: px }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden ring-2 ring-emerald-500/40 select-none ${className}`}
      >
        <svg width={px} height={px} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect width="64" height="64" rx="32" fill="#064E3B" />
          <circle cx="32" cy="24" r="11" fill="#10B981" fillOpacity="0.25" />
          <path d="M14 56C16.5 44 23 39 32 39C41 39 47.5 44 50 56" fill="#059669" />
          <path d="M21 24C21 17.9 25.9 13 32 13C38.1 13 43 17.9 43 24V27C43 32.5 38.1 37 32 37C25.9 37 21 32.5 21 27V24Z" fill="#A7F3D0" />
          {/* Shielded Visor */}
          <rect x="20" y="21" width="24" height="8" rx="4" fill="#022C22" />
          <rect x="24" y="24" width="16" height="2" rx="1" fill="#34D399" />
        </svg>
      </div>
    );
  }

  return (
    <div
      title={role ? `${name} — ${role}` : name}
      data-visual="user-avatar"
      data-variant="photo-style"
      style={{ width: px, height: px }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden shadow-xs select-none ${className}`}
    >
      <svg width={px} height={px} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill={palette.bg} />
        {/* Shoulders / Collar */}
        <path d="M10 64C12 48 20.5 42 32 42C43.5 42 52 48 54 64H10Z" fill={palette.shirt} />
        <path d="M26 42L32 50L38 42" fill="#FFFFFF" fillOpacity="0.9" />
        {/* Neck */}
        <rect x="27" y="34" width="10" height="10" rx="4" fill={palette.skin} />
        {/* Head */}
        <circle cx="32" cy="26" r="12" fill={palette.skin} />
        {/* Hair */}
        <path d="M20 24C20 16.5 25.2 12 32 12C38.8 12 44 16.5 44 24C41.5 20.5 37.5 18.5 32 18.5C26.5 18.5 22.5 20.5 20 24Z" fill={palette.hair} />
        {/* Eyes / Optional Glasses */}
        {hasGlasses ? (
          <>
            <rect x="23.5" y="23.5" width="7" height="4.5" rx="1.5" stroke="#1E293B" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.3" />
            <rect x="33.5" y="23.5" width="7" height="4.5" rx="1.5" stroke="#1E293B" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.3" />
            <line x1="30.5" y1="25.5" x2="33.5" y2="25.5" stroke="#1E293B" strokeWidth="1.4" />
          </>
        ) : (
          <>
            <circle cx="27.5" cy="25.5" r="1.4" fill="#1E293B" />
            <circle cx="36.5" cy="25.5" r="1.4" fill="#1E293B" />
          </>
        )}
        {/* Warm smile */}
        <path d="M28.5 31.5C29.8 32.8 34.2 32.8 35.5 31.5" stroke="#7C2D12" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

// ============================================================================
// 3. MatchScoreRing — Circular SVG progress ring with center percentage
// ============================================================================
export function MatchScoreRing({
  percent,
  size = 56,
  sublabel,
}: {
  percent: number;
  size?: number;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const stroke = Math.max(4, Math.round(size * 0.095));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const ringColor =
    clamped >= 90 ? "var(--status-success-text)" : "var(--accent-primary)";

  return (
    <div
      data-visual="match-score-ring"
      data-percent={clamped}
      className="inline-flex flex-col items-center shrink-0 select-none"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 400ms ease" }}
          />
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center font-extrabold"
          style={{
            color: "var(--text-primary)",
            fontSize: size >= 64 ? "15px" : "13px",
          }}
        >
          {clamped}%
        </div>
      </div>
      {sublabel && (
        <span
          className="mt-1 text-[11px] font-semibold"
          style={{ color: "var(--text-secondary)" }}
        >
          {sublabel}
        </span>
      )}
    </div>
  );
}

// ============================================================================
// 4. RiskGaugeBar — Color-coded segmented gauge bar with status icon
// ============================================================================
export function RiskGaugeBar({
  riskPercent,
  label = "Ghost Risk",
}: {
  riskPercent: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(riskPercent)));
  const level =
    clamped <= 25 ? "Low" : clamped <= 55 ? "Moderate" : "High";
  const activeSegments = Math.max(1, Math.ceil((clamped / 100) * 5));

  const toneColor =
    level === "Low"
      ? "var(--status-success-text)"
      : level === "Moderate"
      ? "var(--status-warning-text)"
      : "var(--status-danger-text)";

  return (
    <div data-visual="risk-gauge-bar" className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-[13px]">
        <span
          className="inline-flex items-center gap-1.5 font-semibold"
          style={{ color: "var(--text-primary)" }}
        >
          {level === "High" ? (
            <AlertTriangle className="h-4 w-4" style={{ color: toneColor }} />
          ) : (
            <ShieldCheck className="h-4 w-4" style={{ color: toneColor }} />
          )}
          {label}
        </span>
        <span className="font-extrabold" style={{ color: toneColor }}>
          {clamped}% {level}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((seg) => (
          <div
            key={seg}
            className="h-2 rounded-full transition-colors"
            style={{
              backgroundColor:
                seg <= activeSegments ? toneColor : "var(--border-subtle)",
              opacity: seg <= activeSegments ? 1 : 0.55,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 5. PostMockVisual — Clean 16:9 SVG infographic cards inside Home feed posts
// ============================================================================
export function PostMockVisual({
  type,
}: {
  type: "fintech-chart" | "saas-metrics" | "ai-agent-flow";
}) {
  return (
    <div
      data-visual="post-mock-visual"
      data-type={type}
      className="w-full overflow-hidden rounded-xl border"
      style={{
        backgroundColor: "var(--bg-surface-subtle)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <svg
        viewBox="0 0 640 220"
        className="w-full h-auto block"
        role="img"
        aria-label={
          type === "fintech-chart"
            ? "UPI Intent Checkout Conversion Funnel Chart"
            : type === "saas-metrics"
            ? "B2B SaaS Net Dollar Retention Cohort Chart"
            : "Agentic AI Workflow Orchestration Diagram"
        }
      >
        {type === "fintech-chart" && (
          <>
            <rect width="640" height="220" fill="var(--bg-surface-subtle)" />
            <text x="28" y="30" fill="var(--text-primary)" fontSize="14" fontWeight="700">
              UPI Intent Checkout Funnel — Latency vs. GMV Lift
            </text>
            <text x="28" y="48" fill="var(--text-secondary)" fontSize="12">
              120M mobile attempts · Cutting 1 redirect step lifts conversion +3.4%
            </text>
            {/* Gridlines */}
            <line x1="28" y1="184" x2="612" y2="184" stroke="var(--border-subtle)" strokeWidth="1.5" />
            <line x1="28" y1="138" x2="612" y2="138" stroke="var(--border-subtle)" strokeDasharray="4 4" />
            <line x1="28" y1="92" x2="612" y2="92" stroke="var(--border-subtle)" strokeDasharray="4 4" />
            {/* Bars */}
            {[
              { x: 56, h: 68, label: "Q1", val: "86.1%" },
              { x: 162, h: 74, label: "Q2", val: "87.4%" },
              { x: 268, h: 84, label: "Q3", val: "89.0%" },
              { x: 374, h: 98, label: "Q4", val: "92.4%" },
            ].map((b, i) => (
              <g key={b.label}>
                <rect
                  x={b.x}
                  y={184 - b.h}
                  width="64"
                  height={b.h}
                  rx="8"
                  fill={i === 3 ? "var(--accent-primary)" : "var(--accent-tint)"}
                />
                <text x={b.x + 32} y={175 - b.h} textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
                  {b.val}
                </text>
                <text x={b.x + 32} y="204" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">
                  {b.label}
                </text>
              </g>
            ))}
            {/* Highlight Callout Box */}
            <rect x="470" y="76" width="142" height="92" rx="12" fill="var(--bg-surface)" stroke="var(--border-accent)" strokeWidth="1.5" />
            <text x="486" y="102" fill="var(--text-secondary)" fontSize="11" fontWeight="600">
              INCREMENTAL GMV
            </text>
            <text x="486" y="132" fill="var(--accent-primary)" fontSize="24" fontWeight="800">
              +3.4%
            </text>
            <text x="486" y="154" fill="var(--status-success-text)" fontSize="11" fontWeight="700">
              p99 &lt; 1.8s Android
            </text>
          </>
        )}

        {type === "saas-metrics" && (
          <>
            <rect width="640" height="220" fill="var(--bg-surface-subtle)" />
            <text x="28" y="34" fill="var(--text-primary)" fontSize="14" fontWeight="700">
              India-to-Global SaaS Pricing — Seat-Only vs. Hybrid Usage NRR
            </text>
            <text x="28" y="54" fill="var(--text-secondary)" fontSize="12">
              Fortune 500 enterprise cohorts · Transparent outcome metering drives 124% NRR
            </text>
            <path d="M40 168 L170 156 L300 132 L430 104 L570 76" stroke="var(--accent-primary)" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M40 174 L170 170 L300 166 L430 160 L570 154" stroke="var(--text-secondary)" strokeWidth="2.5" strokeDasharray="6 4" fill="none" />
            {[
              { x: 40, y: 168, label: "104%" },
              { x: 170, y: 156, label: "109%" },
              { x: 300, y: 132, label: "115%" },
              { x: 430, y: 104, label: "120%" },
              { x: 570, y: 76, label: "124%" },
            ].map((pt) => (
              <g key={pt.label}>
                <circle cx={pt.x} cy={pt.y} r="6" fill="var(--accent-primary)" stroke="var(--bg-surface)" strokeWidth="2.5" />
                <text x={pt.x} y={pt.y - 12} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700">
                  {pt.label}
                </text>
              </g>
            ))}
            <text x="480" y="144" fill="var(--text-secondary)" fontSize="11" fontWeight="600">
              Seat-Only (106%)
            </text>
          </>
        )}

        {type === "ai-agent-flow" && (
          <>
            <rect width="640" height="220" fill="var(--bg-surface-subtle)" />
            <text x="28" y="34" fill="var(--text-primary)" fontSize="14" fontWeight="700">
              Auditable Enterprise AI Copilot — 3-Step CFO Verification Flow
            </text>
            <text x="28" y="54" fill="var(--text-secondary)" fontSize="12">
              Every autonomous collections recommendation links back to ERP invoice proof
            </text>
            {[
              { x: 34, title: "1. ERP Ingest", sub: "1,400+ Ledgers" },
              { x: 236, title: "2. Trace & Risk", sub: "98.4% Audited" },
              { x: 438, title: "3. CFO Approval", sub: "-11 Days DSO" },
            ].map((node, i) => (
              <g key={node.title}>
                <rect
                  x={node.x}
                  y="86"
                  width="168"
                  height="88"
                  rx="14"
                  fill="var(--bg-surface)"
                  stroke={i === 2 ? "var(--accent-primary)" : "var(--border-subtle)"}
                  strokeWidth="2"
                />
                <text x={node.x + 84} y="124" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">
                  {node.title}
                </text>
                <text x={node.x + 84} y="148" textAnchor="middle" fill="var(--accent-primary)" fontSize="12" fontWeight="700">
                  {node.sub}
                </text>
              </g>
            ))}
            <path d="M204 130H234" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" />
            <path d="M406 130H436" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 6. ProfileBannerVisual — Geometric LinkedIn Blue vs. Executive Gold Banner
// ============================================================================
export function ProfileBannerVisual({
  theme,
  compact = false,
}: {
  theme: AppMode;
  compact?: boolean;
}) {
  const isPremium = theme === "premium";
  const heightClass = compact ? "h-16" : "h-32";

  return (
    <div
      data-visual="profile-banner"
      data-theme-variant={theme}
      className={`relative w-full overflow-hidden ${heightClass}`}
      style={{ background: "var(--hero-gradient)" }}
    >
      <svg
        viewBox="0 0 900 180"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {isPremium ? (
          <>
            <circle cx="780" cy="30" r="140" fill="#FCE2BA" fillOpacity="0.22" />
            <circle cx="140" cy="170" r="120" fill="#E7A33E" fillOpacity="0.24" />
            <path d="M0 135 Q 260 55, 520 120 T 900 75" stroke="#FEF7EC" strokeOpacity="0.4" strokeWidth="2.5" fill="none" />
            <path d="M0 160 Q 320 95, 620 145 T 900 110" stroke="#FCE2BA" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
          </>
        ) : (
          <>
            <circle cx="800" cy="20" r="130" fill="#FFFFFF" fillOpacity="0.14" />
            <circle cx="110" cy="165" r="110" fill="#DCE6F1" fillOpacity="0.16" />
            <path d="M0 140 Q 240 60, 500 125 T 900 70" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="2.5" fill="none" />
            <path d="M0 165 Q 320 95, 640 148 T 900 115" stroke="#DCE6F1" strokeOpacity="0.22" strokeWidth="1.5" fill="none" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 7. LockedVisualPreview — Clean miniature blurred SVG preview for Locked Cards
// ============================================================================
export function LockedVisualPreview({
  type,
}: {
  type: "telemetry" | "skill-proof" | "outreach" | "intel" | "commercial";
}) {
  return (
    <div
      data-visual="locked-preview"
      data-type={type}
      className="relative overflow-hidden rounded-xl border p-4"
      style={{
        backgroundColor: "var(--premium-surface)",
        borderColor: "var(--premium-border)",
      }}
    >
      {/* Blurred miniature graphic */}
      <div className="blur-[3.5px] opacity-80 select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 320 88" className="w-full h-20 block">
          {type === "telemetry" && (
            <>
              <rect x="8" y="14" width="130" height="24" rx="6" fill="#FCE2BA" />
              <rect x="150" y="14" width="160" height="24" rx="6" fill="#E7A33E" fillOpacity="0.45" />
              <rect x="8" y="50" width="220" height="14" rx="7" fill="#915907" />
              <rect x="236" y="50" width="74" height="14" rx="7" fill="#FCE2BA" />
            </>
          )}
          {type === "skill-proof" && (
            <>
              <circle cx="48" cy="44" r="28" fill="#FCE2BA" stroke="#915907" strokeWidth="4" />
              <rect x="92" y="18" width="180" height="16" rx="6" fill="#915907" fillOpacity="0.7" />
              <rect x="92" y="44" width="210" height="12" rx="6" fill="#E7A33E" fillOpacity="0.55" />
              <rect x="92" y="64" width="130" height="10" rx="5" fill="#FCE2BA" />
            </>
          )}
          {type === "outreach" && (
            <>
              <rect x="8" y="10" width="210" height="22" rx="10" fill="#FCE2BA" />
              <rect x="96" y="40" width="216" height="22" rx="10" fill="#915907" fillOpacity="0.75" />
              <rect x="8" y="68" width="140" height="12" rx="6" fill="#E7A33E" fillOpacity="0.5" />
            </>
          )}
          {type === "intel" && (
            <>
              {[34, 48, 58, 66, 72, 80].map((h, i) => (
                <rect
                  key={i}
                  x={16 + i * 50}
                  y={84 - h}
                  width="32"
                  height={h}
                  rx="6"
                  fill={i % 2 === 0 ? "#915907" : "#E7A33E"}
                />
              ))}
            </>
          )}
          {type === "commercial" && (
            <>
              <rect x="10" y="12" width="140" height="64" rx="10" fill="#FCE2BA" />
              <rect x="166" y="12" width="144" height="64" rx="10" fill="#E7A33E" fillOpacity="0.45" />
              <rect x="24" y="34" width="90" height="18" rx="5" fill="#915907" />
              <rect x="180" y="34" width="104" height="18" rx="5" fill="#915907" />
            </>
          )}
        </svg>
      </div>

      {/* Centered Crisp Lock Pill */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="li-badge-premium inline-flex items-center gap-1.5 px-3 py-1.5 text-xs shadow-xs"
          style={{ border: "1px solid var(--premium-highlight)" }}
        >
          <Lock className="h-3.5 w-3.5" />
          Premium Visual Signal
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 8. VisualMiniStepper — Compact horizontal 3-dot visual stepper (Scan->Score->Ready)
// ============================================================================
export function VisualMiniStepper({
  steps = ["Scan", "Score", "Ready"],
  completedCount = 3,
  running = false,
}: {
  steps?: string[];
  completedCount?: number;
  running?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      {steps.map((step, idx) => {
        const done = idx < completedCount;
        const active = running && idx === completedCount;
        return (
          <React.Fragment key={step}>
            <span
              className="inline-flex items-center gap-1 font-semibold"
              style={{
                color: done
                  ? "var(--status-success-text)"
                  : active
                  ? "var(--accent-primary)"
                  : "var(--text-secondary)",
              }}
            >
              {done ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    active ? "animate-pulse-soft" : ""
                  }`}
                  style={{
                    backgroundColor: active
                      ? "var(--accent-primary)"
                      : "var(--border-subtle)",
                  }}
                />
              )}
              <span>{step}</span>
            </span>
            {idx < steps.length - 1 && (
              <span
                className="h-px flex-1 min-w-[16px]"
                style={{
                  backgroundColor: done
                    ? "var(--status-success-text)"
                    : "var(--border-subtle)",
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
