"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Clock, Users, Globe, MapPin, Award } from "lucide-react";
import { MOCK_COURSES } from "@/data/courses";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { useCartFavorites } from "@/components/providers/CartFavoritesProvider";
import { pickLocale, formatMad } from "@/lib/utils";
import type { Locale } from "@/types/craft";

type Level = "all" | "beginner" | "intermediate" | "advanced";
type Mode = "all" | "online" | "inperson";

export default function CoursesPage() {
  const t = useTranslations("courses");
  const locale = useLocale() as Locale;
  const { notify } = useCartFavorites();

  const [level, setLevel] = useState<Level>("all");
  const [mode, setMode] = useState<Mode>("all");

  const filtered = useMemo(
    () =>
      MOCK_COURSES.filter((c) => {
        if (level !== "all" && c.level !== level) return false;
        if (mode === "online" && !c.isOnline) return false;
        if (mode === "inperson" && c.isOnline) return false;
        return true;
      }),
    [level, mode]
  );

  const levelBadgeColor: Record<string, string> = {
    beginner: "bg-emerald-100 text-emerald-800",
    intermediate: "bg-amber-100 text-amber-800",
    advanced: "bg-red-100 text-red-800",
  };

  return (
    <section className="relative min-h-screen bg-[var(--bg-primary)] px-4 py-20 sm:px-6 lg:px-8">
      <ZelligePattern variant="starburst" opacity={0.03} className="text-[var(--gold)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <SectionTitle eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {/* Level Filter */}
          <div className="flex items-center gap-1 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-1">
            {(["all", "beginner", "intermediate", "advanced"] as Level[]).map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  level === l
                    ? "bg-[var(--majorelle)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t(l === "all" ? "allLevels" : l)}
              </button>
            ))}
          </div>

          {/* Mode Filter */}
          <div className="flex items-center gap-1 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-1">
            {(["all", "online", "inperson"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  mode === m
                    ? "bg-[var(--terracotta)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {m === "all" ? "All" : m === "online" ? t("online") : t("inPerson")}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-sm text-[var(--text-muted)]"
              >
                {t("noCourses")}
              </motion.p>
            ) : (
              filtered.map((course, i) => (
                <motion.div
                  key={course.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-[var(--border-ornate)] bg-[var(--bg-elevated)] shadow-sm transition-shadow hover:shadow-xl"
                >
                  <ArabesqueCorners />

                  {/* Cover */}
                  <div className="relative h-40 overflow-hidden bg-[var(--bg-sunken)]">
                    <Image
                      src={course.coverImage}
                      alt={pickLocale(course.title, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-6 opacity-80 transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Badges */}
                    <div className="absolute start-3 top-3 flex gap-1.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${levelBadgeColor[course.level]}`}>
                        {t(course.level)}
                      </span>
                      {course.isOnline ? (
                        <span className="flex items-center gap-0.5 rounded-full bg-[var(--majorelle)] px-2 py-0.5 text-[10px] font-bold text-white">
                          <Globe className="h-2.5 w-2.5" /> {t("online_badge")}
                        </span>
                      ) : (
                        <span className="flex items-center gap-0.5 rounded-full bg-[var(--terracotta)] px-2 py-0.5 text-[10px] font-bold text-white">
                          <MapPin className="h-2.5 w-2.5" /> {t("inperson_badge")}
                        </span>
                      )}
                    </div>
                    {/* Spots urgency */}
                    {course.spotsLeft <= 2 && (
                      <span className="absolute bottom-2 end-3 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        🔥 {course.spotsLeft} {t("spotsLeft")}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    {/* Instructor */}
                    <div className="flex items-center gap-2">
                      <Image
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-sunken)] object-contain p-0.5"
                      />
                      <div>
                        <div className="text-[11px] font-semibold text-[var(--text-primary)]">
                          {course.instructor.name}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {course.instructor.yearsExperience}y experience · {course.city}
                        </div>
                      </div>
                    </div>

                    <h2 className="mt-3 font-display text-base font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--majorelle)] transition-colors">
                      {pickLocale(course.title, locale)}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pickLocale(course.description, locale)}
                    </p>

                    {/* Metadata row */}
                    <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--text-muted)]">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" /> {t("maxStudents")} {course.maxStudents}
                      </span>
                      <span className="flex items-center gap-1 text-[var(--saffron)]">
                        <Star className="h-3 w-3 fill-[var(--saffron)]" />
                        {course.rating} ({course.reviewCount})
                      </span>
                      {course.certificate && (
                        <span className="flex items-center gap-1 text-[var(--emerald)]">
                          <Award className="h-3 w-3" /> {t("certificate")}
                        </span>
                      )}
                    </div>

                    {/* Curriculum preview */}
                    {course.curriculum.length > 0 && (
                      <div className="mt-3 rounded-xl bg-[var(--bg-sunken)] p-3">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]">
                          {t("curriculum")}
                        </div>
                        <ul className="mt-1.5 space-y-0.5">
                          {course.curriculum.slice(0, 2).map((item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 text-[11px] text-[var(--text-secondary)]">
                              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--majorelle)]" />
                              {pickLocale(item, locale)}
                            </li>
                          ))}
                          {course.curriculum.length > 2 && (
                            <li className="text-[11px] text-[var(--text-muted)]">
                              +{course.curriculum.length - 2} more
                            </li>
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Next dates */}
                    {course.startDates.length > 0 && (
                      <div className="mt-2 text-[11px] text-[var(--text-muted)]">
                        <span className="font-semibold">{t("startDates")}: </span>
                        {course.startDates.slice(0, 2).map((d) =>
                          new Date(d).toLocaleDateString(
                            locale === "fr" ? "fr-FR" : locale === "ar" ? "ar-MA" : "en-GB",
                            { month: "short", day: "numeric" }
                          )
                        ).join(", ")}
                        {course.startDates.length > 2 && "…"}
                      </div>
                    )}

                    {/* CTA */}
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div>
                        <div className="font-display text-xl font-bold text-[var(--majorelle)]">
                          {formatMad(course.price, locale)}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">per person</div>
                      </div>
                      <button
                        onClick={() => notify(t("enrolledToast"))}
                        className="rounded-full bg-[var(--majorelle)] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[var(--majorelle-hover)] active:scale-95"
                      >
                        {t("enroll")}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
