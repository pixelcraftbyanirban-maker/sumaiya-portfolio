"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Box, ImageIcon } from "lucide-react";
import { ARTIST_PROFILE, SHOWCASE_PROJECTS } from "@/data/portfolio";
import {
  PaperClip,
  ScrambleHeading,
  SoundBadgeButton,
} from "./TactileMarks";
import { TypewriterTagline } from "./TypewriterTagline";

const Viewport3D = dynamic(
  () => import("./three/Viewport3D").then((m) => m.Viewport3D),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-[18px] border border-[#111111]/12 bg-[#f3f1ea] flex items-center justify-center font-mono-body text-[11px] uppercase tracking-[0.08em] text-[#5d5c56]">
        Loading 3D studio stage…
      </div>
    ),
  }
);

gsap.registerPlugin(useGSAP);

interface FolderBand {
  href: string;
  num: string;
  title: string;
  summary: string;
  badge: string;
  bg: string;
  tabAlignClass: string;
  zIndex: string;
}

const FOLDER_BANDS: FolderBand[] = [
  {
    href: "/work",
    num: "01",
    title: "WORK",
    summary: "6 Real 3D Projects · Drone Modeling, Kitchen ArchViz, Toaster, Living Room, Hammer & Axe",
    badge: "6 PROJECTS",
    bg: "#ff6b42",
    tabAlignClass: "left-4 sm:left-[6%]",
    zIndex: "z-10",
  },
  {
    href: "/archive",
    num: "02",
    title: "ARCHIVE",
    summary: "8 Software Tools · Alternate Camera Angles, Topology & UV Studies",
    badge: "3DS MAX · BLENDER · MAYA",
    bg: "#fef09a",
    tabAlignClass: "left-20 sm:left-[28%]",
    zIndex: "z-20",
  },
  {
    href: "/about",
    num: "03",
    title: "ABOUT",
    summary: "CAD Centre, Jadavpur University · Skills, Education & Languages",
    badge: "BIO + CV",
    bg: "#bce0f4",
    tabAlignClass: "left-36 sm:left-[52%]",
    zIndex: "z-30",
  },
  {
    href: "/contact",
    num: "04",
    title: "CONTACT",
    summary: "Direct Email, Phone, LinkedIn & Behance · Jadavpur, Kolkata",
    badge: "OPEN FOR 2026–27",
    bg: "#ffd4eb",
    tabAlignClass: "left-52 sm:left-[74%]",
    zIndex: "z-40",
  },
];

export function HomeFolderIndex() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [heroMode, setHeroMode] = useState<"render" | "3d">("render");
  const featured = SHOWCASE_PROJECTS[0];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(".folder-band", {
        y: 36,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="min-h-screen flex flex-col justify-between paper-grid-canvas text-[#111111]"
    >
      {/* Top Masthead */}
      <header className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-9 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#111111]/10">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff6b42] border border-[#111111]" />
            <span className="font-mono-body text-[11px] uppercase tracking-[0.12em] text-[#3f3e3a]">
              {ARTIST_PROFILE.role}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <SoundBadgeButton />
            <div className="border border-[#111111] bg-[#faf9f5] px-3 py-1.5 font-mono-body text-[10px] leading-tight uppercase tracking-[0.1em]">
              <div className="font-semibold">PORTFOLIO INDEX</div>
              <div className="text-[#5d5c56]">{ARTIST_PROFILE.versionStamp}</div>
            </div>
          </div>
        </div>

        {/* Masthead Hero Row */}
        <div className="mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <ScrambleHeading
              text={ARTIST_PROFILE.shortName}
              as="h1"
              className="font-display text-5xl sm:text-7xl lg:text-[84px] font-medium uppercase leading-[0.94] tracking-[-0.015em]"
            />
            <div className="mt-4">
              <TypewriterTagline />
            </div>
            <p className="mt-4 max-w-xl font-mono-body text-xs sm:text-sm leading-relaxed text-[#3f3e3a]">
              {ARTIST_PROFILE.bio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] text-[#faf9f5] font-mono-body text-xs uppercase tracking-[0.06em] hover:bg-[#ff6b42] hover:text-[#111111] transition-colors"
              >
                <Box className="w-3.5 h-3.5" aria-hidden="true" />
                View Selected Work (06)
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#111111] bg-[#faf9f5] text-[#111111] font-mono-body text-xs uppercase tracking-[0.06em] hover:bg-[#ffd4eb] transition-colors"
              >
                Get in touch
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Featured Project Preview + Live 3D Toggle */}
          <div className="lg:col-span-5 relative">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-mono-body text-[10px] uppercase tracking-[0.08em] text-[#5d5c56] truncate">
                Featured · {featured.title}
              </span>
              <div className="shrink-0 inline-flex items-center gap-1 p-0.5 rounded-full bg-[#efeeea] border border-[#111111]/15">
                <button
                  type="button"
                  onClick={() => setHeroMode("render")}
                  aria-pressed={heroMode === "render"}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-body text-[9.5px] uppercase tracking-[0.05em] cursor-pointer ${
                    heroMode === "render"
                      ? "bg-[#111111] text-[#faf9f5]"
                      : "text-[#111111]"
                  }`}
                >
                  <ImageIcon className="w-3 h-3" aria-hidden="true" />
                  Render
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode("3d")}
                  aria-pressed={heroMode === "3d"}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono-body text-[9.5px] uppercase tracking-[0.05em] cursor-pointer ${
                    heroMode === "3d"
                      ? "bg-[#111111] text-[#faf9f5]"
                      : "text-[#111111]"
                  }`}
                >
                  <Box className="w-3 h-3" aria-hidden="true" />
                  3D Study
                </button>
              </div>
            </div>

            {heroMode === "render" ? (
              <Link
                href="/work"
                className="group block relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-[20px] border border-[#111111]/18 overflow-hidden bg-[#0a0a0a]"
              >
                <div className="hidden sm:block absolute top-2 right-4 z-20 rotate-[12deg]">
                  <PaperClip className="w-6 h-12" />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.images[0].src}
                  srcSet={featured.images[0].srcSet}
                  sizes={featured.images[0].sizes}
                  alt={featured.images[0].alt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain sm:object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15 font-mono-body text-[9px] sm:text-[10px] uppercase tracking-[0.06em] text-[#111111]">
                  {featured.index} · {featured.category}
                </span>
              </Link>
            ) : (
              <Viewport3D
                modelId={featured.id}
                title={`${featured.title} (3D Study)`}
                topology={featured.topology}
                compact
              />
            )}
          </div>
        </div>
      </header>

      {/* Stacked Physical Manila Folder Dividers */}
      <nav
        aria-label="Portfolio sections index"
        className="w-full pt-8 sm:pt-10 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-10">
          {FOLDER_BANDS.map((band, index) => (
            <div
              key={band.href}
              className={`folder-band relative ${band.zIndex} ${
                index > 0 ? "-mt-2 sm:-mt-3" : ""
              }`}
            >
              {index === 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -top-4 right-52 z-30 rotate-[-3deg] bg-[#faf9f5] border border-[#111111] px-3 py-1 shadow-sm items-center gap-2 font-mono-body text-[9.5px] uppercase tracking-[0.08em]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#111111]" />
                  <span>POLY CHECK: ALL QUADS</span>
                </div>
              )}

              {index === 3 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -top-4 left-[46%] z-40 rotate-[2deg] bg-[#faf9f5] border border-dashed border-[#111111] px-3 py-1 items-center gap-2 font-mono-body text-[9.5px] uppercase tracking-[0.1em]"
                >
                  <span>POST · KOLKATA 70032 · 3D</span>
                </div>
              )}

              <Link
                href={band.href}
                style={{ backgroundColor: band.bg }}
                className="group relative block rounded-t-[20px] sm:rounded-t-[26px] border-t border-x border-[#111111]/18 px-5 sm:px-10 pt-5 sm:pt-6 pb-10 sm:pb-12 transition-transform duration-200 ease-out hover:-translate-y-2.5 focus-visible:-translate-y-2.5 shadow-[0_-6px_20px_-10px_rgba(17,17,17,0.16)]"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: band.bg }}
                  className={`hidden sm:inline-flex items-center gap-1.5 absolute -top-7 ${band.tabAlignClass} h-8 px-4 rounded-t-[13px] border-t border-x border-[#111111]/18 font-mono-body text-[11px] font-medium tracking-[0.05em] uppercase text-[#111111]`}
                >
                  <span className="opacity-70">{band.num}</span>
                  <span>{band.title}</span>
                </span>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-baseline gap-3 sm:gap-5">
                    <span className="font-mono-body text-xs sm:text-sm font-semibold opacity-70">
                      {band.num}
                    </span>
                    <span className="font-display text-3xl sm:text-5xl font-medium uppercase tracking-tight leading-none">
                      {band.title}
                    </span>
                    <span className="hidden md:inline font-mono-body text-xs text-[#111111]/80 ml-3">
                      — {band.summary}
                    </span>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="md:hidden font-mono-body text-[11px] text-[#111111]/85 truncate max-w-[230px]">
                      {band.summary}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#111111]/25 bg-[#faf9f5]/55 font-mono-body text-[10px] uppercase tracking-[0.07em] group-hover:bg-[#111111] group-hover:text-[#faf9f5] transition-colors">
                      {band.badge}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Index Stamp Bar */}
        <div className="relative z-50 bg-[#ffd4eb] border-t border-[#111111]/15 px-5 sm:px-10 py-3.5">
          <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-body text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#111111]">
            <span>
              {ARTIST_PROFILE.location.toUpperCase()} — {ARTIST_PROFILE.country}
            </span>
            <span>
              DIPLOMA IN MULTIMEDIA &amp; ANIMATION WITH GENAI · JADAVPUR UNIVERSITY
            </span>
          </div>
        </div>
      </nav>
    </div>
  );
}
