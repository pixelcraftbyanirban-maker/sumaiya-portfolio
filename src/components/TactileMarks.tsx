"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+#";

export function ScrambleHeading({
  text,
  as = "h1",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2" | "span";
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const elRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return;
    }

    let frame = 0;
    const totalFrames = 16;
    const interval = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "’" || char === "'" || char === ".") {
            return char;
          }
          if (idx < revealedCount) return char;
          return SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join("");

      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [text]);

  const Tag = as;
  return (
    <Tag
      ref={elRef as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}

export function BrushUnderline({
  className = "w-full max-w-[320px] h-4",
}: {
  className?: string;
}) {
  const rootRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".brush-reveal",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 0.72,
          ease: "power3.out",
          delay: 0.12,
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 320 18"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <g className="brush-reveal">
        <path
          d="M3 10.5C68 7.5 142 6.8 316 8.2"
          stroke="#111111"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M12 12.2C96 9.8 205 9.1 304 10.5"
          stroke="#111111"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity="0.72"
        />
      </g>
    </svg>
  );
}

export function BrushRedaction({ className = "w-14 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 84 16"
      fill="none"
      aria-hidden="true"
      className={`inline-block align-middle mx-1 ${className}`}
    >
      <path
        d="M3 8.5C22 6.8 54 6.5 81 8.2"
        stroke="#111111"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M7 11.2C29 9.5 57 9.6 77 10.6"
        stroke="#111111"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function StudioStamp({
  topLabel = "MODEL WITH CARE",
  code = "3 D M",
  serial = "NO. 00.001",
  className = "",
}: {
  topLabel?: string;
  code?: string;
  serial?: string;
  className?: string;
}) {
  const letters = code.split(" ");
  return (
    <div
      className={`inline-flex flex-col items-end select-none ${className}`}
      aria-hidden="true"
    >
      <span className="font-mono-body text-[8px] tracking-[0.18em] uppercase text-[#111111]/80 mb-1">
        {topLabel}
      </span>
      <div className="flex items-center gap-0.5">
        {letters.map((ch, idx) => (
          <span
            key={idx}
            className="w-6 h-6 rounded-full border border-[#111111] flex items-center justify-center font-mono-body text-[11px] font-semibold leading-none bg-[#faf9f5]"
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="mt-1 flex items-center gap-1.5 text-[8px] font-mono-body tracking-[0.1em]">
        <span className="px-2 py-0.5 rounded-full border border-[#111111]">
          {serial}
        </span>
        <span className="font-semibold tracking-tight">↑↑CE</span>
      </div>
    </div>
  );
}

export function PaperClip({ className = "w-8 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 92"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none drop-shadow-[1px_3px_3px_rgba(0,0,0,0.22)] ${className}`}
    >
      <path
        d="M14 26V69C14 76.732 20.268 83 28 83C35.732 83 40 76.732 40 69V18C40 9.163 32.837 2 24 2C15.163 2 8 9.163 8 18V66C8 70.97 12.03 75 17 75C21.97 75 26 70.97 26 66V24"
        stroke="#8F8F8B"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M14 26V69C14 76.732 20.268 83 28 83C35.732 83 40 76.732 40 69V18C40 9.163 32.837 2 24 2C15.163 2 8 9.163 8 18V66C8 70.97 12.03 75 17 75C21.97 75 26 70.97 26 66V24"
        stroke="#E4E4DF"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SoundBadgeButton() {
  const [enabled, setEnabled] = useState(false);

  const playClick = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(enabled ? 360 : 520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(
        enabled ? 210 : 780,
        ctx.currentTime + 0.06
      );
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch {
      // AudioContext unavailable or blocked; fail quietly
    }
  }, [enabled]);

  return (
    <button
      type="button"
      onClick={() => {
        playClick();
        setEnabled((prev) => !prev);
      }}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute tactile studio sound" : "Enable tactile studio sound"}
      title={enabled ? "Sound FX: ON" : "Sound FX: OFF"}
      className="group relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#c4c2ff] border border-[#111111] text-[#111111] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        {enabled ? (
          <>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </>
        ) : (
          <>
            <line x1="22" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="22" y2="15" />
          </>
        )}
      </svg>
    </button>
  );
}
