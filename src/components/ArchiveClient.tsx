"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_STUDIES,
  TOOLS_STACK,
  type ArchiveStudy,
} from "@/data/portfolio";
import {
  BrushUnderline,
  PaperClip,
  ScrambleHeading,
  SoundBadgeButton,
} from "./TactileMarks";

function StudyVisual({ study }: { study: ArchiveStudy }) {
  if (study.variant === "image" && study.previewImage) {
    return (
      <div className="w-full h-44 sm:h-52 rounded-xl border border-[#111111]/20 overflow-hidden bg-[#191918]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.previewImage}
          alt={study.title}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (study.variant === "uv") {
    return (
      <div
        aria-hidden="true"
        className="w-full h-44 sm:h-52 rounded-xl border border-[#111111]/20 overflow-hidden grid grid-cols-6 grid-rows-4"
      >
        {Array.from({ length: 24 }).map((_, idx) => {
          const row = Math.floor(idx / 6);
          const col = idx % 6;
          const dark = (row + col) % 2 === 0;
          return (
            <div
              key={idx}
              className={`flex items-center justify-center font-mono-body text-[8px] ${
                dark
                  ? "bg-[#111111]/85 text-[#faf9f5]"
                  : "bg-[#faf9f5] text-[#111111]/60"
              }`}
            >
              {idx % 5 === 0 ? `U${col}V${row}` : ""}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <svg viewBox="0 0 280 140" className="w-full h-44 sm:h-52" aria-hidden="true">
      <rect width="280" height="140" rx="12" fill="#faf9f5" fillOpacity="0.45" />
      <g stroke="#111111" strokeWidth="1" fill="none">
        <circle cx="140" cy="70" r="48" />
        <circle cx="140" cy="70" r="34" />
        <circle cx="140" cy="70" r="20" strokeDasharray="3 3" />
        <ellipse cx="140" cy="70" rx="48" ry="18" />
        <ellipse cx="140" cy="70" rx="18" ry="48" />
        <line x1="60" y1="70" x2="220" y2="70" strokeOpacity="0.35" />
        <line x1="140" y1="12" x2="140" y2="128" strokeOpacity="0.35" />
      </g>
    </svg>
  );
}

export function ArchiveClient() {
  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#111111]/12">
        <div className="lg:col-span-6 flex flex-wrap items-center gap-5">
          <div>
            <ScrambleHeading
              text="ARCHIVE"
              as="h1"
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium uppercase leading-none tracking-tight"
            />
            <BrushUnderline className="mt-2 w-44 sm:w-56 h-4" />
          </div>
          <SoundBadgeButton />
          <span className="font-script text-2xl text-[#3f3e3a] -rotate-3">
            angles &amp; tools
          </span>
        </div>

        <div className="lg:col-span-6">
          <p className="font-mono-body text-xs sm:text-sm leading-relaxed text-[#3f3e3a]">
            Alternate render angles, hard-surface prop studies, UV layout
            checks, and pipeline tools across 3ds Max, Blender, Maya, V-Ray, and
            Houdini{" "}
            <span className="marker-highlight font-medium text-[#111111]">
              collected in one studio archive.
            </span>
          </p>
        </div>
      </div>

      {/* Tools I Use Matrix */}
      <section aria-labelledby="archive-tools" className="mt-10">
        <h2
          id="archive-tools"
          className="font-mono-body text-[11px] uppercase tracking-[0.12em] text-[#5d5c56] mb-4"
        >
          Tools I Use — Production Stack (08)
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {TOOLS_STACK.map((tool) => (
            <div
              key={tool.name}
              className="rounded-2xl border border-[#111111]/14 bg-[#faf9f5] p-3 flex flex-col items-start justify-between gap-2 hover:-translate-y-0.5 transition-transform"
            >
              <span
                style={{ backgroundColor: tool.badgeColor }}
                className="px-2 py-1 rounded-lg border border-[#111111] font-mono-body text-[11px] font-bold tracking-wider"
              >
                {tool.shortCode}
              </span>
              <div>
                <div className="font-mono-body text-xs font-semibold text-[#111111]">
                  {tool.name}
                </div>
                <div className="font-mono-body text-[10px] text-[#5d5c56] leading-snug mt-0.5">
                  {tool.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12-Column Asymmetric Tactile Bento Grid */}
      <section aria-labelledby="archive-studies" className="mt-12">
        <h2
          id="archive-studies"
          className="font-mono-body text-[11px] uppercase tracking-[0.12em] text-[#5d5c56] mb-4"
        >
          Render Angles, Lookdev &amp; Topology Studies (07)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {ARCHIVE_STUDIES.map((study, idx) => (
            <article
              key={study.id}
              style={{ backgroundColor: study.surfaceTint }}
              className={`relative rounded-[22px] border border-[#111111]/18 p-5 flex flex-col justify-between gap-4 ${study.spanClass}`}
            >
              {(idx === 0 || idx === 3) && (
                <div className="hidden sm:block absolute -top-4 left-40 z-20 rotate-[12deg]">
                  <PaperClip className="w-7 h-14" />
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#faf9f5]/90 border border-[#111111]/20 font-mono-body text-[10px] uppercase tracking-[0.08em]">
                  {study.tag}
                </span>
                <span className="font-mono-body text-[10px] text-[#111111]/75">
                  {study.tools.join(" · ")}
                </span>
              </div>

              <StudyVisual study={study} />

              <div>
                <h3 className="font-display text-2xl uppercase tracking-tight leading-none text-[#111111]">
                  {study.title}
                </h3>
                <p className="mt-1.5 font-mono-body text-[11px] leading-relaxed text-[#111111]/85">
                  {study.note}
                </p>

                {study.modelId && (
                  <Link
                    href={`/work?model=${study.modelId}`}
                    className="mt-3 inline-flex items-center gap-1 font-mono-body text-[11px] font-semibold uppercase tracking-[0.05em] underline underline-offset-4 hover:opacity-75"
                  >
                    Inspect in 3D Stage
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
