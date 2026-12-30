"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ARTIST_PROFILE } from "@/data/portfolio";
import { FoldableReceipt } from "./FoldableReceipt";
import {
  BrushRedaction,
  BrushUnderline,
  ScrambleHeading,
  StudioStamp,
} from "./TactileMarks";

export function ContactClient() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked; fallback silently
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-14 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left Column: LET'S TALK + Interactive Foldable 3D Render Receipt */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <ScrambleHeading
            text="LET’S TALK"
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-[84px] font-medium uppercase leading-[0.94] tracking-tight"
          />
          <BrushUnderline className="mt-2 w-56 sm:w-72 h-4" />

          <div className="mt-10 sm:mt-12 pl-2 sm:pl-6">
            <FoldableReceipt />
          </div>
        </div>

        {/* Right Column: Studio Stamp, Staggered Editorial Copy, Connect Links */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Top-right HWC / 3D Quality Stamp */}
          <div className="flex justify-end mb-6 sm:mb-10">
            <StudioStamp
              topLabel="MODEL WITH CURIOSITY"
              code="3 D M"
              serial="NO. 00.001"
            />
          </div>

          {/* Staggered Two-Paragraph Tactile Copy (Directly inspired by reference!) */}
          <div className="space-y-8 font-mono-body text-xs sm:text-[13px] leading-[1.75] text-[#111111]">
            <p className="max-w-[340px]">
              Got a 3D brief, a <BrushRedaction /> product visualization
              concept, or an architectural study in mind? Write to me. I’m
              excited to learn, collaborate, and reply to every message.
            </p>

            <p className="max-w-[380px] sm:ml-auto lg:mr-8">
              I’m open to <BrushRedaction className="w-12 h-3" /> internships,
              junior 3D modeling roles, and project work in 2026–2027:
              hard-surface assets, interior objects, and product renders. Based
              in {ARTIST_PROFILE.location}, working with teams anywhere.
            </p>
          </div>

          {/* Thin Horizontal Rule */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#111111]/60 max-w-xl">
            <h2 className="font-display text-4xl sm:text-5xl font-medium uppercase tracking-tight">
              CONNECT WITH ME
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono-body text-xs sm:text-sm">
              <div className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${ARTIST_PROFILE.email}`}
                  className="font-medium hover:underline underline-offset-4"
                >
                  {ARTIST_PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#111111]/20 bg-[#faf9f5] text-[10px] uppercase tracking-[0.06em] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-700" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={ARTIST_PROFILE.phoneHref}
                className="uppercase tracking-[0.04em] hover:underline underline-offset-4"
              >
                {ARTIST_PROFILE.phoneDisplay}
              </a>

              <a
                href={ARTIST_PROFILE.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-[0.05em] hover:underline underline-offset-4"
              >
                BEHANCE
              </a>

              <a
                href={ARTIST_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-[0.05em] hover:underline underline-offset-4"
              >
                LINKEDIN
              </a>
            </div>

            <p className="mt-6 font-mono-body text-[11px] text-[#5d5c56]">
              © 2026 {ARTIST_PROFILE.name} · {ARTIST_PROFILE.location},{" "}
              {ARTIST_PROFILE.country} · Featured{" "}
              <a
                href="https://www.behance.net/gallery/260673847/Drone-Modeling"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#111111]"
              >
                Drone Modeling on Behance ↗
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
