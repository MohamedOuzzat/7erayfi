"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionTitle } from "@/components/ornaments/SectionTitle";
import { ArabesqueCorners } from "@/components/ornaments/ArabesqueCorner";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow={t("eyebrow")}
          arabicAccent="تواصل"
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-12">
          <div className="space-y-5 md:col-span-5">
            <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6">
              <MapPin className="h-5 w-5 text-[var(--terracotta)]" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                Marrakech &amp; Fes Desks
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Derb Sidi Bouloukate, Medina, Marrakech · Seffarine Quarter, Fes el-Bali
              </p>
            </div>

            <div className="rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-6">
              <Mail className="h-5 w-5 text-[var(--majorelle)]" />
              <h2 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                Concierge &amp; Commissions
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                atelier@7erayfi.ma
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-ornate)] bg-[var(--bg-elevated)] p-7 shadow-sm md:col-span-7">
            <ArabesqueCorners />
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-10 w-10 text-[var(--emerald)]" />
                <p className="mt-4 text-sm font-semibold text-[var(--text-primary)]">{t("sent")}</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="relative z-10 space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t("name")}
                  </label>
                  <input
                    required
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t("email")}
                  </label>
                  <input
                    type="email"
                    required
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t("subject")}
                  </label>
                  <input
                    required
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t("message")}
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm focus:border-[var(--majorelle)] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--majorelle)] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[var(--majorelle-hover)]"
                >
                  <Send className="h-4 w-4" />
                  <span>{t("send")}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
