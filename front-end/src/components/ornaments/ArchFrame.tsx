import React from "react";
import { cn } from "@/lib/utils";

interface ArchFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: "moorish" | "pointed" | "pill";
  accentColor?: string;
  ornate?: boolean;
}

/**
 * Moroccan Horseshoe / Moorish Arch Frame.
 * Frames photography, portraits, and hero scenes with brass/gold double strokes.
 */
export function ArchFrame({
  children,
  className,
  innerClassName,
  variant = "moorish",
  accentColor = "var(--gold)",
  ornate = true,
}: ArchFrameProps) {
  const radiusClass =
    variant === "pointed"
      ? "rounded-t-[48%] rounded-b-2xl"
      : variant === "pill"
        ? "rounded-t-full rounded-b-xl"
        : "rounded-t-[50%] rounded-b-2xl";

  return (
    <div className={cn("relative p-1.5", className)}>
      {/* Outer hairline brass arch */}
      {ornate && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 border opacity-75 transition-opacity duration-300",
            radiusClass
          )}
          style={{ borderColor: accentColor }}
        />
      )}

      {/* Keystone zellige diamond at apex */}
      {ornate && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border bg-[var(--bg-elevated)]"
          style={{ borderColor: accentColor }}
        />
      )}

      {/* Inner clipped arch container */}
      <div
        className={cn(
          "relative h-full w-full overflow-hidden border border-[var(--border-ornate)] bg-[var(--bg-elevated)] shadow-[var(--shadow-arch)]",
          radiusClass,
          innerClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
