"use client";

import { useEffect, useState } from "react";

type CornerKey = "tl" | "tr" | "br" | "bl";

export function FoldableReceipt() {
  const [folded, setFolded] = useState<Record<CornerKey, boolean>>({
    tl: true,
    tr: false,
    br: false,
    bl: false,
  });
  const [straightened, setStraightened] = useState(false);
  const [timestamp, setTimestamp] = useState("2026 · STUDIO PASS");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const now = new Date();
      const formatted = now.toLocaleString("en-IN", {
        weekday: "short",
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      setTimestamp(formatted);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleCorner = (corner: CornerKey) => {
    setFolded((prev) => ({ ...prev, [corner]: !prev[corner] }));
  };

  const clipCornerTL = folded.tl ? "32px 0" : "0 0";
  const clipCornerTR = folded.tr ? "calc(100% - 32px) 0" : "100% 0";
  const clipCornerBR = folded.br ? "calc(100% - 32px) 100%" : "100% 100%";
  const clipCornerBL = folded.bl ? "32px 100%" : "0 100%";

  const polygonClip = `polygon(${clipCornerTL}, ${
    folded.tr ? "calc(100% - 32px) 0, 100% 32px" : "100% 0"
  }, ${
    folded.br ? "100% calc(100% - 32px), calc(100% - 32px) 100%" : "100% 100%"
  }, ${
    folded.bl ? "32px 100%, 0 calc(100% - 32px)" : "0 100%"
  }, ${folded.tl ? "0 32px" : "0 0"})`;

  void clipCornerTR;
  void clipCornerBR;
  void clipCornerBL;

  return (
    <div className="relative inline-block w-full max-w-[300px] sm:max-w-[320px] select-none">
      {/* Subtle tilt toggle button */}
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-body text-[10px] uppercase tracking-[0.12em] text-[#5d5c56]">
          Click corners to fold
        </span>
        <button
          type="button"
          onClick={() => setStraightened((s) => !s)}
          className="px-2.5 py-1 rounded-full border border-[#111111]/20 bg-[#faf9f5] font-mono-body text-[10px] uppercase tracking-[0.06em] hover:border-[#111111] transition-colors cursor-pointer"
        >
          {straightened ? "Tilt 11°" : "Straighten"}
        </button>
      </div>

      {/* Tilted Thermal Receipt */}
      <div
        className={`relative mx-auto sm:mx-0 transition-transform duration-300 ease-out ${
          straightened
            ? "rotate-0"
            : "-rotate-[4deg] sm:-rotate-[10deg] hover:-rotate-[6deg]"
        }`}
      >
        <div
          style={{ clipPath: polygonClip }}
          className="receipt-paper relative border border-[#111111]/45 px-5 py-6 text-[#111111] font-mono-body text-[11px] leading-[1.45]"
        >
          {/* Folded Corner Flaps */}
          {folded.tl && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-[#e7e4dc] to-[#fbfaf6] border-r border-b border-[#111111]/35 shadow-sm"
            />
          )}
          {folded.tr && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-[#e7e4dc] to-[#fbfaf6] border-l border-b border-[#111111]/35 shadow-sm"
            />
          )}
          {folded.br && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-[#e7e4dc] to-[#fbfaf6] border-l border-t border-[#111111]/35 shadow-sm"
            />
          )}
          {folded.bl && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-tr from-[#e7e4dc] to-[#fbfaf6] border-r border-t border-[#111111]/35 shadow-sm"
            />
          )}

          {/* Barcode */}
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 120 28"
              className="w-28 h-6"
              aria-hidden="true"
            >
              {[
                4, 8, 11, 16, 18, 23, 28, 30, 35, 39, 41, 46, 51, 53, 58, 63,
                67, 70, 75, 79, 84, 86, 91, 96, 100, 104, 109, 114,
              ].map((x, idx) => (
                <rect
                  key={x}
                  x={x}
                  y={2}
                  width={idx % 3 === 0 ? 3 : 1.5}
                  height={22}
                  fill="#111111"
                />
              ))}
            </svg>
            <p className="mt-1.5 text-center font-semibold tracking-tight">
              Thank you!
            </p>
            <p className="text-center text-[10px]">
              Render check complete
            </p>
            <p className="mt-1 text-[9px] text-[#3f3e3a]">
              Ticket No: #SK-3D26
            </p>
            <p className="text-[9px] text-[#5d5c56]">{timestamp}</p>
          </div>

          <div className="my-3 border-t border-dashed border-[#111111]/40" />

          <p className="text-center text-[10px] tracking-[0.06em] uppercase">
            3D MODELING / PASS 01
          </p>
          <p className="text-center text-[10px] tracking-[0.06em] uppercase text-[#5d5c56]">
            ========================
          </p>

          <p className="mt-2 text-center font-display text-base tracking-[0.04em] uppercase">
            ALL QUADS, CLEAN LOOPS
          </p>

          <div className="mt-3 space-y-1 text-[10px]">
            <div className="flex justify-between">
              <span>HARD-SURFACE PASS</span>
              <span>OK</span>
            </div>
            <div className="flex justify-between">
              <span>SUB-D CREASES</span>
              <span>04</span>
            </div>
            <div className="flex justify-between">
              <span>V-RAY LIGHT RIGS</span>
              <span>12</span>
            </div>
            <div className="flex justify-between">
              <span>UV SHELLS PACKED</span>
              <span>96%</span>
            </div>
            <div className="flex justify-between">
              <span>N-GONS FOUND</span>
              <span>00</span>
            </div>
          </div>

          <div className="my-3 border-t border-dashed border-[#111111]/40" />

          <div className="flex justify-between text-[11px] font-semibold">
            <span>STATUS</span>
            <span>READY TO MODEL</span>
          </div>
          <p className="mt-1 text-center text-[9.5px] uppercase tracking-[0.03em] text-[#3f3e3a]">
            3DS MAX · BLENDER · MAYA · HOUDINI
          </p>

          <div className="my-3 border-t border-dashed border-[#111111]/40" />

          <div className="flex items-center justify-between text-[8.5px] uppercase tracking-[0.08em] text-[#5d5c56]">
            <span>JADAVPUR</span>
            <span className="font-semibold text-[#111111] border border-[#111111] rounded-full px-2 py-0.5">
              3D ART
            </span>
            <span>KOLKATA</span>
          </div>
        </div>

        {/* 4 Interactive Fold Corner Hit Targets */}
        <button
          type="button"
          onClick={() => toggleCorner("tl")}
          aria-label="Fold or unfold top-left receipt corner"
          aria-pressed={folded.tl}
          className="absolute top-0 left-0 w-10 h-10 cursor-pointer rounded-br-lg hover:bg-[#111111]/5 focus-visible:bg-[#111111]/10"
        />
        <button
          type="button"
          onClick={() => toggleCorner("tr")}
          aria-label="Fold or unfold top-right receipt corner"
          aria-pressed={folded.tr}
          className="absolute top-0 right-0 w-10 h-10 cursor-pointer rounded-bl-lg hover:bg-[#111111]/5 focus-visible:bg-[#111111]/10"
        />
        <button
          type="button"
          onClick={() => toggleCorner("br")}
          aria-label="Fold or unfold bottom-right receipt corner"
          aria-pressed={folded.br}
          className="absolute bottom-0 right-0 w-10 h-10 cursor-pointer rounded-tl-lg hover:bg-[#111111]/5 focus-visible:bg-[#111111]/10"
        />
        <button
          type="button"
          onClick={() => toggleCorner("bl")}
          aria-label="Fold or unfold bottom-left receipt corner"
          aria-pressed={folded.bl}
          className="absolute bottom-0 left-0 w-10 h-10 cursor-pointer rounded-tr-lg hover:bg-[#111111]/5 focus-visible:bg-[#111111]/10"
        />
      </div>
    </div>
  );
}
