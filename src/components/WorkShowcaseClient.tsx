"use client";

import dynamic from "next/dynamic";
import { useState, useRef } from "react";
import { ArrowUpRight, Box, Eye, ImageIcon } from "lucide-react";
import {
  SHOWCASE_PROJECTS,
  type ModelId,
} from "@/data/portfolio";
import {
  BrushUnderline,
  PaperClip,
  ScrambleHeading,
} from "./TactileMarks";

const Viewport3D = dynamic(
  () => import("./three/Viewport3D").then((m) => m.Viewport3D),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-[4/3] sm:aspect-[16/10] lg:h-[440px] rounded-[20px] border border-[#111111]/15 bg-[#f3f1ea] flex items-center justify-center font-mono-body text-xs uppercase tracking-[0.08em] text-[#5d5c56]">
        Initializing Three.js Studio Viewport…
      </div>
    ),
  }
);

export function WorkShowcaseClient({
  initialModelId,
}: {
  initialModelId?: ModelId;
}) {
  const [selectedId, setSelectedId] = useState<ModelId>(
    initialModelId ?? "drone"
  );
  const [viewMode, setViewMode] = useState<"render" | "3d">(
    initialModelId ? "3d" : "render"
  );
  const [activeAngleIdx, setActiveAngleIdx] = useState<Record<string, number>>(
    {}
  );
  const inspectorRef = useRef<HTMLElement>(null);

  const selectedProject =
    SHOWCASE_PROJECTS.find((p) => p.id === selectedId) ?? SHOWCASE_PROJECTS[0];
  const inspectorAngleIdx = activeAngleIdx[selectedProject.id] ?? 0;
  const activeInspectorImage =
    selectedProject.images[inspectorAngleIdx] ?? selectedProject.images[0];

  const handleOpenInspector = (id: ModelId, mode: "render" | "3d") => {
    setSelectedId(id);
    setViewMode(mode);
    inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
      {/* Intro Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#111111]/12">
        <div className="lg:col-span-6">
          <ScrambleHeading
            text="SELECTED WORK"
            as="h1"
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium uppercase leading-none tracking-tight"
          />
          <BrushUnderline className="mt-2 w-56 sm:w-72 h-4" />
        </div>

        <div className="lg:col-span-6">
          <p className="font-mono-body text-xs sm:text-sm leading-relaxed text-[#3f3e3a]">
            Selected 3D interior spaces, product visualizations, and hard-surface
            prop studies — each taken from{" "}
            <span className="marker-highlight font-medium text-[#111111]">
              clean polygon modeling to final lit render.
            </span>
          </p>
          <p className="mt-2 font-mono-body text-[11px] text-[#5d5c56]">
            6 completed renders below · Featuring Compact Folding Drone, Architectural Interiors &amp; Props —{" "}
            <a
              href="https://www.behance.net/gallery/260673847/Drone-Modeling"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[#111111] hover:text-[#ff6b42]"
            >
              Behance Drone Gallery ↗
            </a>
          </p>
        </div>
      </div>

      {/* 2-Column Editorial Project Gallery */}
      <section aria-label="Selected 3D work gallery" className="mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {SHOWCASE_PROJECTS.map((project, idx) => {
            const isSelected = project.id === selectedProject.id;
            const cardAngleIdx = activeAngleIdx[project.id] ?? 0;
            const cardImg = project.images[cardAngleIdx] ?? project.images[0];

            return (
              <article key={project.id} className="group relative">
                {idx === 0 && (
                  <div className="hidden sm:block absolute -top-5 right-6 z-20 rotate-[14deg]">
                    <PaperClip className="w-7 h-16" />
                  </div>
                )}

                <div
                  className={`relative aspect-[4/3] sm:aspect-[16/10] rounded-[24px] overflow-hidden border bg-[#0a0a0a] transition-all duration-200 ${
                    isSelected
                      ? "border-[#111111] ring-2 ring-[#ff6b42]/50"
                      : "border-[#111111]/15 group-hover:border-[#111111]/45"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cardImg.src}
                    srcSet={cardImg.srcSet}
                    sizes={cardImg.sizes ?? "(max-width: 768px) 100vw, 50vw"}
                    alt={cardImg.alt}
                    className={`w-full h-full object-center transition-transform duration-300 group-hover:scale-[1.02] ${
                      project.id === "drone" ? "object-contain sm:object-cover" : "object-cover"
                    }`}
                  />

                  {/* Top-left Index & Angle Switcher */}
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15 font-mono-body text-[10px] uppercase tracking-[0.06em] text-[#111111]">
                      {project.index} · {project.tools.slice(0, 2).join(" / ")}
                    </span>

                    {project.images.length > 1 && (
                      <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15">
                        {project.images.map((img, angleIdx) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() =>
                              setActiveAngleIdx((prev) => ({
                                ...prev,
                                [project.id]: angleIdx,
                              }))
                            }
                            aria-label={`Show ${img.label}`}
                            aria-pressed={cardAngleIdx === angleIdx}
                            className={`px-2 py-0.5 rounded-full font-mono-body text-[9px] uppercase tracking-[0.04em] cursor-pointer transition-colors ${
                              cardAngleIdx === angleIdx
                                ? "bg-[#111111] text-[#faf9f5]"
                                : "text-[#111111] hover:bg-[#111111]/10"
                            }`}
                          >
                            Cam 0{angleIdx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom-right Action Pills */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenInspector(project.id, "render")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#faf9f5]/95 border border-[#111111]/20 text-[#111111] font-mono-body text-[10px] uppercase tracking-[0.05em] hover:bg-[#fef09a] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenInspector(project.id, "3d")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#111111] text-[#faf9f5] font-mono-body text-[10px] uppercase tracking-[0.05em] hover:bg-[#ff6b42] hover:text-[#111111] transition-colors cursor-pointer"
                    >
                      <Box className="w-3 h-3" aria-hidden="true" />
                      3D Study
                    </button>
                  </div>
                </div>

                {/* Below-card Title + Category (matches reference rhythm) */}
                <div className="mt-3 px-1 flex items-baseline justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleOpenInspector(project.id, "render")}
                    className="text-left font-mono-body text-xs sm:text-sm font-medium uppercase tracking-[0.04em] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {project.title}
                  </button>
                  <span className="shrink-0 font-mono-body text-[10px] sm:text-xs uppercase tracking-[0.06em] text-[#5d5c56]">
                    {project.category}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Project Inspector & 3D Viewport Stage */}
      <section
        ref={inspectorRef}
        aria-label="Project breakdown and 3D study stage"
        className="mt-16 pt-12 border-t border-[#111111]/12 scroll-mt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <Box className="w-4 h-4 text-[#ff6b42]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight">
              PROJECT INSPECTOR &amp; 3D STUDY STAGE
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Project Switcher */}
            <div
              role="tablist"
              aria-label="Select project to inspect"
              className="flex flex-wrap gap-1.5"
            >
              {SHOWCASE_PROJECTS.map((proj) => {
                const active = proj.id === selectedProject.id;
                return (
                  <button
                    key={proj.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    className={`px-3 py-1.5 rounded-full font-mono-body text-[10px] sm:text-[11px] uppercase tracking-[0.05em] border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#ff6b42] border-[#111111] text-[#111111] font-semibold"
                        : "bg-[#faf9f5] border-[#111111]/20 text-[#3f3e3a] hover:border-[#111111]"
                    }`}
                  >
                    {proj.index} {proj.title.split(" ")[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 flex flex-col gap-3">
            {/* Render vs Interactive 3D Switch */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Inspector view mode"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-[#efeeea] border border-[#111111]/15"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("render")}
                  aria-pressed={viewMode === "render"}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-body text-[10px] sm:text-[11px] uppercase tracking-[0.05em] cursor-pointer transition-colors ${
                    viewMode === "render"
                      ? "bg-[#111111] text-[#faf9f5]"
                      : "text-[#111111] hover:bg-[#111111]/10"
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  Final Render
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("3d")}
                  aria-pressed={viewMode === "3d"}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono-body text-[10px] sm:text-[11px] uppercase tracking-[0.05em] cursor-pointer transition-colors ${
                    viewMode === "3d"
                      ? "bg-[#111111] text-[#faf9f5]"
                      : "text-[#111111] hover:bg-[#111111]/10"
                  }`}
                >
                  <Box className="w-3.5 h-3.5" aria-hidden="true" />
                  Interactive 3D Study
                </button>
              </div>

              {viewMode === "render" && selectedProject.images.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {selectedProject.images.map((img, angleIdx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() =>
                        setActiveAngleIdx((prev) => ({
                          ...prev,
                          [selectedProject.id]: angleIdx,
                        }))
                      }
                      aria-pressed={inspectorAngleIdx === angleIdx}
                      className={`px-3 py-1 rounded-full font-mono-body text-[10px] uppercase tracking-[0.05em] border cursor-pointer transition-colors ${
                        inspectorAngleIdx === angleIdx
                          ? "bg-[#fef09a] border-[#111111] text-[#111111] font-medium"
                          : "bg-[#faf9f5] border-[#111111]/20 text-[#3f3e3a]"
                      }`}
                    >
                      {img.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {viewMode === "render" ? (
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[440px] rounded-[20px] border border-[#111111]/15 bg-[#0a0a0a] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeInspectorImage.src}
                  srcSet={activeInspectorImage.srcSet}
                  sizes={activeInspectorImage.sizes ?? "(max-width: 1024px) 100vw, 65vw"}
                  alt={activeInspectorImage.alt}
                  className="w-full h-full object-contain"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15 font-mono-body text-[10px] uppercase tracking-[0.06em] text-[#111111]">
                  {activeInspectorImage.label}
                </div>
              </div>
            ) : (
              <Viewport3D
                modelId={selectedProject.id}
                title={`${selectedProject.title} (3D Study)`}
                topology={selectedProject.topology}
              />
            )}
          </div>

          {/* Spec Sheet Sidebar */}
          <aside className="lg:col-span-4 rounded-[20px] border border-[#111111]/15 bg-[#faf9f5] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between font-mono-body text-[10px] uppercase tracking-[0.1em] text-[#5d5c56]">
                <span>PROJECT {selectedProject.index} / 05</span>
                <span className="px-2 py-0.5 rounded-full bg-[#bce0f4] text-[#111111] border border-[#111111]/15">
                  {selectedProject.year}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl uppercase leading-tight">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono-body text-[11px] uppercase tracking-[0.08em] text-[#5d5c56]">
                {selectedProject.category}
              </p>

              <p className="mt-4 font-mono-body text-xs leading-relaxed text-[#3f3e3a]">
                {selectedProject.description}
              </p>

              <ul className="mt-4 space-y-1.5 font-mono-body text-[11px] text-[#111111]">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#ff6b42] font-bold" aria-hidden="true">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#111111]/12 space-y-3">
              <div className="grid grid-cols-2 gap-2 font-mono-body text-[10px]">
                <div className="p-2.5 rounded-xl bg-[#f3f1ea]">
                  <span className="block text-[#5d5c56] uppercase">Discipline</span>
                  <span className="font-semibold">{selectedProject.topology}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#f3f1ea]">
                  <span className="block text-[#5d5c56] uppercase">Output</span>
                  <span className="font-semibold">{selectedProject.renderType}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-full border border-[#111111]/20 font-mono-body text-[10px] uppercase"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] text-[#faf9f5] font-mono-body text-xs uppercase tracking-[0.06em] hover:bg-[#ff6b42] hover:text-[#111111] transition-colors"
              >
                View on Behance
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
