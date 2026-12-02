import React from "react";
import { cn } from "@/lib/utils";

interface ArabesqueCornerProps {
  className?: string;
}

/**
 * Four-corner Moroccan arabesque filigree accents for featured cards and certificates.
 */
export function ArabesqueCorners({ className }: ArabesqueCornerProps) {
  const cornerSvg = (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" className="text-[var(--saffron)]">
      <path
        d="M2 24 V8 C2 4.686 4.686 2 8 2 H24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6 17 V9 C6 7.343 7.343 6 9 6 H17"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="1.8" fill="currentColor" />
    </svg>
  );

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="absolute start-2 top-2">{cornerSvg}</div>
      <div className="absolute end-2 top-2 scale-x-[-1]">{cornerSvg}</div>
      <div className="absolute bottom-2 start-2 scale-y-[-1]">{cornerSvg}</div>
      <div className="absolute bottom-2 end-2 scale-[-1]">{cornerSvg}</div>
    </div>
  );
}
