import React from "react";
import { cn } from "@/lib/utils";

interface MoucharabiehLatticeProps {
  className?: string;
  opacity?: number;
}

/**
 * Carved cedarwood / plaster Moucharabieh (Mashrabiya) geometric screen overlay.
 */
export function MoucharabiehLattice({ className, opacity = 0.09 }: MoucharabiehLatticeProps) {
  const id = React.useId().replace(/:/g, "");
  const patternId = `moucharabieh-${id}`;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ opacity }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width="60" height="60" patternUnits="userSpaceOnUse">
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <path d="M30 0 L60 30 L30 60 L0 30 Z" />
              <path d="M15 0 L60 45 M0 15 L45 60 M45 0 L0 45 M60 15 L15 60" strokeOpacity="0.6" />
              <circle cx="30" cy="30" r="8" />
              <circle cx="30" cy="30" r="2.5" fill="currentColor" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
