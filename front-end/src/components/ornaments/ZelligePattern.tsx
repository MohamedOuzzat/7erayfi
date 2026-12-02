"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ZelligePatternProps {
  className?: string;
  opacity?: number;
  variant?: "khatam" | "starburst" | "mosaic";
  mouseOffset?: { x: number; y: number };
}

/**
 * Reusable geometric Moroccan Zellige (8-point Khatam star & interlaced lattice) SVG background.
 * Uses subtle transform-only parallax when mouseOffset is passed.
 */
export function ZelligePattern({
  className,
  opacity = 0.08,
  variant = "khatam",
  mouseOffset,
}: ZelligePatternProps) {
  const id = React.useId().replace(/:/g, "");
  const patternId = `zellige-${variant}-${id}`;

  const transformStyle = mouseOffset
    ? {
        transform: `translate3d(${mouseOffset.x * 14}px, ${mouseOffset.y * 14}px, 0)`,
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
      }
    : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ opacity }}
    >
      <svg
        className="h-[115%] w-[115%] -ms-[7.5%] -mt-[7.5%]"
        style={transformStyle}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {variant === "khatam" && (
            <pattern id={patternId} width="96" height="96" patternUnits="userSpaceOnUse">
              <rect width="96" height="96" fill="none" />
              {/* Interlaced 8-point star */}
              <g stroke="currentColor" strokeWidth="1.2" fill="none">
                <rect x="24" y="24" width="48" height="48" />
                <rect x="24" y="24" width="48" height="48" transform="rotate(45 48 48)" />
                <circle cx="48" cy="48" r="10" />
                <path d="M48 0 L48 16 M48 80 L48 96 M0 48 L16 48 M80 48 L96 48" />
                <path d="M0 0 L18 18 M96 0 L78 18 M0 96 L18 78 M96 96 L78 78" />
              </g>
              {/* Corner quarter stars */}
              <circle cx="0" cy="0" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="96" cy="0" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="0" cy="96" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="96" cy="96" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
          )}

          {variant === "starburst" && (
            <pattern id={patternId} width="80" height="80" patternUnits="userSpaceOnUse">
              <g stroke="currentColor" strokeWidth="1.1" fill="none">
                <polygon points="40,6 49,31 74,40 49,49 40,74 31,49 6,40 31,31" />
                <polygon points="40,18 45,35 62,40 45,45 40,62 35,45 18,40 35,35" />
                <circle cx="40" cy="40" r="5" />
                <path d="M0 40 L6 40 M74 40 L80 40 M40 0 L40 6 M40 74 L40 80" />
              </g>
            </pattern>
          )}

          {variant === "mosaic" && (
            <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <path d="M32 0 L64 32 L32 64 L0 32 Z" />
                <rect x="18" y="18" width="28" height="28" />
                <rect x="18" y="18" width="28" height="28" transform="rotate(45 32 32)" />
                <circle cx="32" cy="32" r="4" fill="currentColor" fillOpacity="0.25" />
              </g>
            </pattern>
          )}
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Horizontal Zellige geometric divider between sections.
 */
export function ZelligeDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative mx-auto flex w-full max-w-5xl items-center justify-center gap-4 py-4", className)}
    >
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[var(--border-ornate)] to-[var(--saffron)]/50" />
      <svg
        width="52"
        height="28"
        viewBox="0 0 52 28"
        fill="none"
        className="shrink-0 text-[var(--saffron)]"
      >
        <path d="M2 14 H14 M38 14 H50" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        <rect x="19" y="7" width="14" height="14" stroke="var(--majorelle)" strokeWidth="1.5" />
        <rect
          x="19"
          y="7"
          width="14"
          height="14"
          transform="rotate(45 26 14)"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="26" cy="14" r="2.8" fill="var(--terracotta)" />
      </svg>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[var(--border-ornate)] to-[var(--saffron)]/50" />
    </div>
  );
}
