"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LanternMotifProps {
  className?: string;
  lit?: boolean;
  size?: number;
}

/**
 * Pierced brass Moroccan Fanoos lantern with optional warm flickering aura.
 */
export function LanternMotif({ className, lit = true, size = 110 }: LanternMotifProps) {
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      {lit && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full blur-2xl"
          style={{
            width: size * 1.4,
            height: size * 1.4,
            background:
              "radial-gradient(circle, rgba(231,185,75,0.45) 0%, rgba(196,90,59,0.18) 50%, transparent 75%)",
          }}
          animate={{ opacity: [0.65, 0.95, 0.75, 1, 0.65], scale: [0.96, 1.04, 0.99, 1.03, 0.96] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <svg
        width={size}
        height={size * 1.45}
        viewBox="0 0 100 145"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)]"
      >
        {/* Suspension chain */}
        <line x1="50" y1="0" x2="50" y2="18" stroke="#E7B94B" strokeWidth="2" />
        <circle cx="50" cy="21" r="4" stroke="#E7B94B" strokeWidth="2" />
        {/* Cupola dome */}
        <path
          d="M32 45 C32 31 41 25 50 25 C59 25 68 31 68 45 Z"
          fill={lit ? "#9E6E24" : "#3E3228"}
          stroke="#E7B94B"
          strokeWidth="1.8"
        />
        {/* Crown filigree */}
        <path d="M26 45 H74 L70 53 H30 Z" fill="#C9963B" stroke="#E7B94B" strokeWidth="1.5" />
        {/* Lantern body */}
        <path
          d="M30 53 L23 95 L32 114 H68 L77 95 L70 53 Z"
          fill={lit ? "url(#lanternGlow)" : "#26201A"}
          stroke="#E7B94B"
          strokeWidth="2"
        />
        {/* Pierced Moorish arch windows */}
        <path
          d="M39 107 V72 C39 64 44 60 50 60 C56 60 61 64 61 72 V107 Z"
          fill={lit ? "#FFF3C4" : "#151210"}
          fillOpacity={lit ? 0.9 : 0.6}
          stroke="#E7B94B"
          strokeWidth="1.4"
        />
        {/* Star lattice inside window */}
        <path
          d="M50 70 L53 80 L61 83 L53 86 L50 96 L47 86 L39 83 L47 80 Z"
          fill={lit ? "#D99B26" : "#4A3E33"}
          fillOpacity="0.85"
        />
        {/* Base finial */}
        <path d="M32 114 L42 126 H58 L68 114 Z" fill="#A67428" stroke="#E7B94B" strokeWidth="1.5" />
        <path d="M46 126 L50 139 L54 126 Z" fill="#E7B94B" />
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFE99A" />
            <stop offset="55%" stopColor="#D99B26" />
            <stop offset="100%" stopColor="#825016" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}
