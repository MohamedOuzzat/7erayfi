"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

/**
 * Zellige 8-point star SVG preloader that draws itself and opens via an arch reveal.
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let active = true;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const showTimer = setTimeout(() => {
      if (!active) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || sessionStorage.getItem("7erayfi-seen-preloader")) return;
      setVisible(true);
      hideTimer = setTimeout(() => {
        if (!active) return;
        sessionStorage.setItem("7erayfi-seen-preloader", "1");
        setVisible(false);
      }, 1550);
    }, 0);

    return () => {
      active = false;
      clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "ellipse(120% 0% at 50% 0%)",
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A1026] text-[#F6EEDC]"
        >
          <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
            <motion.rect
              x="23"
              y="23"
              width="64"
              height="64"
              stroke="#1F3FBF"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.75, ease: "easeInOut" }}
            />
            <motion.rect
              x="23"
              y="23"
              width="64"
              height="64"
              transform="rotate(45 55 55)"
              stroke="#E7B94B"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: "easeInOut" }}
            />
            <motion.circle
              cx="55"
              cy="55"
              r="14"
              stroke="#C45A3B"
              strokeWidth="2.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
            />
          </svg>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-4 flex items-center gap-3"
          >
            <span className="font-arabic text-3xl text-[#E7B94B]">حرفي</span>
            <span className="h-4 w-[1px] bg-[#E7B94B]/40" />
            <span className="font-display text-2xl tracking-[0.22em] uppercase">7erayfi</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Scroll progress ribbon styled as a Moroccan Majorelle-to-Gold ornamental border.
 */
export function ScrollProgressBorder() {
  const { scrollYProgress } = useScroll();
  const locale = useLocale();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: locale === "ar" ? "100%" : "0%" }}
      className="fixed top-0 start-0 end-0 z-[75] h-[3px] bg-gradient-to-r from-[var(--majorelle)] via-[var(--gold)] to-[var(--terracotta)]"
    />
  );
}

/**
 * Subtle gold-ring custom cursor shown only on desktop fine-pointer devices.
 */
export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      setActive(Boolean(target?.closest("a, button, [role='button']")));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:block"
      style={{
        transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0) scale(${active ? 1.45 : 1})`,
        transition: "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div
        className={cn(
          "h-7 w-7 rounded-full border transition-colors duration-200",
          active
            ? "border-[var(--terracotta)] bg-[var(--saffron)]/15"
            : "border-[var(--saffron)]/55"
        )}
      />
    </div>
  );
}

/**
 * Magnetic button wrapper for primary calls to action.
 */
export function MagneticButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        setOffset({ x, y });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}

/**
 * 3D Perspective Tilt Card with mouse-tracking warm gold aura.
 */
export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
          rx: (0.5 - py) * 7,
          ry: (px - 0.5) * 7,
          gx: px * 100,
          gy: py * 100,
        });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn("relative", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, var(--glow-gold), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
