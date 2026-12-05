"use client";

import React from "react";

interface AgentAvatarProps {
  initials: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  shape?: "circle" | "square";
  variant?: "accent" | "subtle" | "premium";
  className?: string;
}

const SIZE_MAP = {
  xs: "w-7 h-7 text-[11px]",
  sm: "w-9 h-9 text-xs",
  md: "w-11 h-11 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-20 h-20 text-2xl",
};

export function AgentAvatar({
  initials,
  size = "md",
  shape = "circle",
  variant = "accent",
  className = "",
}: AgentAvatarProps) {
  const style: React.CSSProperties =
    variant === "premium"
      ? {
          background: "var(--premium-gradient)",
          color: "var(--text-on-accent)",
        }
      : variant === "subtle"
      ? {
          backgroundColor: "var(--badge-bg)",
          color: "var(--badge-text)",
        }
      : {
          backgroundColor: "var(--accent-primary)",
          color: "var(--text-on-accent)",
        };

  return (
    <div
      style={style}
      className={`${SIZE_MAP[size]} ${
        shape === "circle" ? "rounded-full" : "rounded-lg"
      } inline-flex shrink-0 items-center justify-center font-bold tracking-tight select-none transition-colors duration-200 ${className}`}
    >
      {initials}
    </div>
  );
}
