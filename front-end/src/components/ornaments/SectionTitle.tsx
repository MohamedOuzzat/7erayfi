import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow: string;
  arabicAccent?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}

/**
 * Editorial Moroccan section header with Arabic calligraphy accent,
 * Zellige diamond separator, and Cormorant Garamond serif title.
 */
export function SectionTitle({
  eyebrow,
  arabicAccent,
  title,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-start",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)]/85 px-4 py-1 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--terracotta)]",
          align === "center" ? "justify-center" : "justify-start"
        )}
      >
        <span className="h-1.5 w-1.5 rotate-45 bg-[var(--saffron)]" aria-hidden="true" />
        <span>{eyebrow}</span>
        {arabicAccent && (
          <span className="font-arabic text-sm tracking-normal text-[var(--majorelle)]">
            {arabicAccent}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
