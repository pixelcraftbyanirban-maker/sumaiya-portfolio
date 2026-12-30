"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "3D MODELING · PRODUCT VIZ · ARCHITECTURE",
  "3DS MAX · BLENDER · MAYA · V-RAY",
  "HARD-SURFACE · INTERIOR ASSETS · TOPOLOGY",
];

export function TypewriterTagline() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(PHRASES[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const current = PHRASES[phraseIndex];

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), 2400);
      return () => window.clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      const nextPhrase = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }, 180);
      return () => window.clearTimeout(nextPhrase);
    }

    const tick = window.setTimeout(
      () => {
        setCharCount((c) => c + (deleting ? -1 : 1));
      },
      deleting ? 20 : 42
    );

    return () => window.clearTimeout(tick);
  }, [charCount, deleting, phraseIndex]);

  const currentText = PHRASES[phraseIndex].slice(0, charCount);

  return (
    <p className="font-mono-body text-[11px] sm:text-xs uppercase tracking-[0.1em] text-[#3f3e3a] min-h-[1.5em]">
      <span>{currentText}</span>
      <span
        aria-hidden="true"
        className="inline-block w-2 h-3.5 ml-1 align-middle bg-[#111111] animate-pulse"
      />
    </p>
  );
}
