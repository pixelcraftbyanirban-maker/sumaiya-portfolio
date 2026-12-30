"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ARTIST_PROFILE, TOOLS_STACK } from "@/data/portfolio";
import {
  BrushUnderline,
  PaperClip,
  ScrambleHeading,
} from "./TactileMarks";

export function AboutClient() {
  const [monoPrint, setMonoPrint] = useState(false);

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Taped Physical Portrait Collage */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[330px] pt-10">
            {/* Backing handwritten studio card */}
            <div
              aria-hidden="true"
              className="absolute inset-x-2 top-2 bottom-4 -rotate-[3deg] bg-[#f4f3ee] border border-[#111111]/20 shadow-sm p-4"
            >
              <p className="font-script text-2xl text-[#111111]/85 -mt-1 ml-2">
                sumaiya · 3d artist
              </p>
            </div>

            {/* Translucent Masking Tape Strip */}
            <div
              aria-hidden="true"
              className="relative z-30 mx-auto -mb-4 w-36 h-8 bg-[#e5e2d7]/90 border border-[#111111]/15 rotate-[-1.5deg] shadow-xs"
            />

            {/* Main Framed Photo Print */}
            <figure className="relative z-20 mx-auto w-[86%] bg-[#faf9f5] p-3 border border-[#111111]/25 shadow-[0_18px_36px_-18px_rgba(17,17,17,0.35)] rotate-[1.2deg]">
              <div className="relative aspect-[849/1090] w-full overflow-hidden bg-[#ebe8df]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ARTIST_PROFILE.portraitSrc}
                  alt="Portrait of Sumaiya Khatun, 3D Modeling Artist"
                  className={`w-full h-full object-cover transition-all duration-300 ${
                    monoPrint ? "grayscale contrast-125" : "contrast-[1.03]"
                  }`}
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between font-mono-body text-[10px] uppercase tracking-[0.08em] text-[#5d5c56]">
                <span>JADAVPUR, KOLKATA</span>
                <button
                  type="button"
                  onClick={() => setMonoPrint((m) => !m)}
                  className="px-2 py-0.5 rounded-full border border-[#111111]/20 text-[#111111] hover:bg-[#bce0f4] transition-colors cursor-pointer"
                >
                  {monoPrint ? "Color Print" : "Mono Print"}
                </button>
              </figcaption>
            </figure>

            {/* Silver Paperclip on Right Edge */}
            <div className="absolute top-28 -right-2 sm:-right-4 z-30 rotate-[18deg]">
              <PaperClip className="w-8 h-16" />
            </div>

            {/* Tactile Stickers Around Portrait (arranged cleanly on all viewports) */}
            <div className="relative z-30 mt-6 flex items-center justify-center gap-4">
              {/* Pixel Ring Sticker */}
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-xl bg-[#bce0f4] border-2 border-[#111111] flex items-center justify-center font-mono-body text-[10px] font-bold rotate-[-8deg] shadow-xs"
              >
                QUAD
              </div>

              {/* Lavender Studio Pill */}
              <div
                aria-hidden="true"
                className="px-4 py-1.5 rounded-full bg-[#c4c2ff] border border-[#111111] font-mono-body text-[11px] font-semibold uppercase tracking-[0.08em] rotate-[4deg]"
              >
                3D · MESH · PASS
              </div>

              {/* Yellow Spec Badge */}
              <div
                aria-hidden="true"
                className="px-3 py-2 rounded-xl bg-[#fef09a] border-2 border-[#111111] flex items-center justify-center font-mono-body text-[10px] font-bold leading-none rotate-[7deg] shadow-xs"
              >
                SUB-D
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: About Me Bio, Education, Skills & Languages */}
        <div className="lg:col-span-7">
          <ScrambleHeading
            text="ABOUT ME"
            as="h1"
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium uppercase leading-none tracking-tight"
          />
          <BrushUnderline className="mt-2 w-52 sm:w-64 h-4" />

          <div className="mt-7 space-y-4 font-mono-body text-sm sm:text-[15px] leading-[1.8] text-[#111111]">
            <p>
              I’m <span className="font-semibold">{ARTIST_PROFILE.name}</span>,
              an aspiring <span className="font-semibold">{ARTIST_PROFILE.role}</span>{" "}
              who enjoys{" "}
              <span className="marker-highlight">creating 3D models</span> and
              exploring{" "}
              <span className="marker-highlight">product visualization</span>.
            </p>
            <p className="text-[#3f3e3a]">
              I’m passionate about learning new techniques, improving my
              modeling skills, and{" "}
              <span className="marker-highlight text-[#111111]">
                bringing creative ideas to life
              </span>
              . I’m excited to gain{" "}
              <span className="underline decoration-[#111111] decoration-2 underline-offset-4 text-[#111111]">
                hands-on experience
              </span>
              , work on interesting projects, and grow as a 3D artist.
            </p>
          </div>

          {/* Primary Action Links with Arrows */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono-body text-xs sm:text-sm font-medium">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Get in Touch <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              View 3D Work <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <a
              href={ARTIST_PROFILE.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              Behance <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={ARTIST_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Structured CV Credentials Grid */}
          <div className="mt-10 pt-8 border-t border-[#111111]/12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Education */}
            <section
              aria-labelledby="education-heading"
              className="rounded-[18px] border border-[#111111]/14 bg-[#faf9f5] p-5"
            >
              <h2
                id="education-heading"
                className="font-display text-2xl uppercase tracking-tight"
              >
                EDUCATION
              </h2>
              <div className="mt-4 space-y-4 font-mono-body">
                {ARTIST_PROFILE.education.map((edu) => (
                  <div key={edu.title} className="border-l-2 border-[#bce0f4] pl-3">
                    <span className="block text-[10px] uppercase tracking-[0.1em] text-[#5d5c56]">
                      {edu.level}
                    </span>
                    <h3 className="mt-0.5 text-xs sm:text-sm font-semibold text-[#111111]">
                      {edu.title}
                    </h3>
                    <p className="text-xs text-[#3f3e3a]">{edu.institution}</p>
                    <p className="text-[11px] text-[#5d5c56]">{edu.period}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills & Languages */}
            <section
              aria-labelledby="skills-heading"
              className="rounded-[18px] border border-[#111111]/14 bg-[#faf9f5] p-5 flex flex-col justify-between"
            >
              <div>
                <h2
                  id="skills-heading"
                  className="font-display text-2xl uppercase tracking-tight"
                >
                  CORE SKILLS
                </h2>
                <ul className="mt-3 space-y-1.5 font-mono-body text-xs text-[#111111]">
                  {ARTIST_PROFILE.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <span className="text-[#ff6b42] font-bold" aria-hidden="true">
                        •
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#111111]/10">
                <span className="block font-mono-body text-[10px] uppercase tracking-[0.1em] text-[#5d5c56] mb-2">
                  Languages Spoken
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ARTIST_PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-1 rounded-full bg-[#f3f1ea] border border-[#111111]/15 font-mono-body text-[11px]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Software Stack Badges */}
          <section aria-labelledby="tools-heading" className="mt-6">
            <h2
              id="tools-heading"
              className="font-mono-body text-[11px] uppercase tracking-[0.12em] text-[#5d5c56] mb-3"
            >
              Software & Pipeline Tools
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {TOOLS_STACK.map((tool) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#111111]/14 bg-[#faf9f5]"
                >
                  <span
                    style={{ backgroundColor: tool.badgeColor }}
                    className="w-8 h-8 shrink-0 rounded-lg border border-[#111111] flex items-center justify-center font-mono-body text-[10px] font-bold"
                  >
                    {tool.shortCode}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-body text-xs font-semibold truncate">
                      {tool.name}
                    </div>
                    <div className="font-mono-body text-[9.5px] text-[#5d5c56] truncate">
                      {tool.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
