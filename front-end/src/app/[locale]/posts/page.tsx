"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_POSTS } from "@/data/posts";
import { CRAFT_CATEGORIES } from "@/data/categories";
import { ZelligePattern } from "@/components/ornaments/ZelligePattern";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";
import { pickLocale } from "@/lib/utils";
import type { Locale } from "@/types/craft";

export default function PostsPage() {
  const t = useTranslations("posts");
  const locale = useLocale() as Locale;
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? MOCK_POSTS
        : MOCK_POSTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const categories = [
    { slug: "all", name: { en: "All Crafts", fr: "Tous les Artisanats", ar: "جميع الحرف" } },
    ...CRAFT_CATEGORIES.filter((c) => MOCK_POSTS.some((p) => p.category === c.slug)),
  ];

  const levelColors: Record<string, string> = {
    "zellige-mosaic": "bg-[var(--majorelle)] text-white",
    "berber-rugs": "bg-[var(--terracotta)] text-white",
    "pottery-ceramics": "bg-[var(--emerald)] text-white",
    "leather-babouches": "bg-amber-700 text-white",
    "thuya-wood": "bg-green-700 text-white",
    "copper-lanterns": "bg-[var(--saffron)] text-black",
  };

  return (
    <section className="relative min-h-screen bg-[var(--bg-primary)] px-4 py-20 sm:px-6 lg:px-8">
      <ZelligePattern variant="khatam" opacity={0.03} className="text-[var(--majorelle)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <SectionTitle eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                activeCategory === cat.slug
                  ? "border-[var(--majorelle)] bg-[var(--majorelle)] text-white"
                  : "border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--majorelle)] hover:text-[var(--majorelle)]"
              }`}
            >
              {pickLocale(cat.name, locale)}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center text-sm text-[var(--text-muted)]"
              >
                {t("noPosts")}
              </motion.p>
            ) : (
              filtered.map((post, i) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="group relative overflow-hidden rounded-[1.5rem] border border-[var(--border-ornate)] bg-[var(--bg-elevated)] shadow-sm transition-shadow hover:shadow-lg"
                >
                  <ArabesqueCorners />

                  {/* Cover Image */}
                  <div className="relative h-44 overflow-hidden bg-[var(--bg-sunken)]">
                    <Image
                      src={post.coverImage}
                      alt={pickLocale(post.title, locale)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-6 opacity-80 transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Category Badge */}
                    <span
                      className={`absolute start-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${levelColors[post.category] ?? "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"}`}
                    >
                      {post.category.replace(/-/g, " ")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString(
                          locale === "ar" ? "ar-MA" : locale === "fr" ? "fr-FR" : "en-GB",
                          { year: "numeric", month: "long", day: "numeric" }
                        )}
                      </time>
                      <span>·</span>
                      <span>{post.readingTime} {t("minRead")}</span>
                    </div>

                    <h2 className="mt-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--majorelle)] transition-colors">
                      {pickLocale(post.title, locale)}
                    </h2>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pickLocale(post.excerpt, locale)}
                    </p>

                    {/* Tags */}
                    <div className="mt-3 flex flex-wrap gap-1">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--bg-sunken)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Author & Read link */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={post.author.avatar}
                          alt={post.author.name}
                          width={28}
                          height={28}
                          className="h-7 w-7 rounded-full border border-[var(--border-ornate)] bg-[var(--bg-sunken)] object-contain p-0.5"
                        />
                        <div>
                          <div className="text-[11px] font-semibold text-[var(--text-primary)]">{post.author.name}</div>
                          <div className="text-[10px] text-[var(--text-muted)]">{post.author.city}</div>
                        </div>
                      </div>
                      <Link
                        href={`/posts/${post.slug}`}
                        className="rounded-full border border-[var(--majorelle)] px-3 py-1.5 text-[11px] font-semibold text-[var(--majorelle)] hover:bg-[var(--majorelle)] hover:text-white transition-colors"
                      >
                        {t("readMore")} →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
