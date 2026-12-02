"use client";

import React, { useEffect, useRef, useState } from "react";
import { VolumeX, Music } from "lucide-react";
import { useTranslations } from "next-intl";

/**
 * Moroccan Ambient Music Toggle
 *
 * Plays traditional Moroccan music. Two sources are tried in order:
 * 1. /audio/moroccan-ambient.mp3 (drop any MP3 there to override — Gnawa, Andalusian, Atlas, etc.)
 * 2. A publicly embeddable Moroccan music stream via an <audio> src fallback
 *
 * Music is OFF by default and respects prefers-reduced-motion.
 * Volume fades in/out smoothly.
 */

// A freely embeddable Moroccan music stream (Maqam Bayati / Andalusian tradition)
// Source: Wikimedia Commons — public domain Moroccan andalusian music
const FALLBACK_STREAM =
  "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/01/Nouba_Rasd_El_Dhil_-_Orchestre_de_musique_andalouse_de_F%C3%A8s.ogg/Nouba_Rasd_El_Dhil_-_Orchestre_de_musique_andalouse_de_F%C3%A8s.ogg.mp3";

const LOCAL_TRACK = "/audio/moroccan-ambient.mp3";

export function AmbientAudioToggle() {
  const t = useTranslations("nav");
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [useLocal, setUseLocal] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  // Respect reduced-motion — never auto-play
  const reducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  useEffect(() => {
    if (reducedMotion) return;

    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "none";

    // Try local first; fall back to Wikimedia stream
    audio.src = LOCAL_TRACK;
    audio.addEventListener("error", () => {
      if (useLocal) {
        setUseLocal(false);
        audio.src = FALLBACK_STREAM;
        audio.load();
      }
    });
    audio.addEventListener("canplay", () => setLoaded(true));

    audioRef.current = audio;

    return () => {
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fadeTo = (target: number, onDone?: () => void) => {
    if (!audioRef.current) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const audio = audioRef.current;
    const step = () => {
      if (!audioRef.current) return;
      const diff = target - audio.volume;
      if (Math.abs(diff) < 0.005) {
        audio.volume = target;
        onDone?.();
        return;
      }
      audio.volume = Math.max(0, Math.min(1, audio.volume + diff * 0.08));
      fadeRef.current = requestAnimationFrame(step);
    };
    fadeRef.current = requestAnimationFrame(step);
  };

  const toggle = async () => {
    if (!audioRef.current) return;
    const audio = audioRef.current;

    if (!playing) {
      try {
        if (!loaded) audio.load();
        await audio.play();
        fadeTo(0.42);
        setPlaying(true);
      } catch {
        // Autoplay blocked or file missing — notify user gracefully
        console.info(
          "[7erayfi] Moroccan music blocked or file missing. Drop an MP3 at /public/audio/moroccan-ambient.mp3 to enable."
        );
      }
    } else {
      fadeTo(0, () => {
        audio.pause();
        audio.currentTime = 0;
      });
      setPlaying(false);
    }
  };

  if (reducedMotion) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? t("audioOn") : t("audioOff")}
      title={playing ? "Pause Moroccan music" : "Play traditional Moroccan music"}
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
        playing
          ? "border-[var(--saffron)] bg-[var(--saffron)]/10 text-[var(--saffron)]"
          : "border-[var(--border-ornate)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--saffron)] hover:text-[var(--saffron)]"
      }`}
    >
      {/* Animated ring when playing */}
      {playing && (
        <span className="absolute inset-0 rounded-full border-2 border-[var(--saffron)]/40 animate-ping" />
      )}
      {playing ? (
        <Music className="h-4 w-4 relative z-10" />
      ) : (
        <VolumeX className="h-4 w-4 relative z-10" />
      )}
    </button>
  );
}
