import { ReactNode } from "react";
import { FolderNav } from "./FolderNav";
import { SiteFooter } from "./SiteFooter";
import { ARTIST_PROFILE } from "@/data/portfolio";

export function PageShell({
  children,
  showFooter = true,
  className = "",
}: {
  children: ReactNode;
  showFooter?: boolean;
  className?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-paper)] text-[#111111]">
      <FolderNav />

      <div className="relative flex-1 paper-grid-canvas">
        {/* Subtle vertical margin edition stamp on desktop */}
        <div
          aria-hidden="true"
          className="hidden xl:flex fixed right-4 bottom-8 z-10 pointer-events-none select-none items-center"
        >
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 font-mono-body text-[10px] tracking-[0.22em] uppercase text-[#5d5c56]"
          >
            {ARTIST_PROFILE.versionStamp}
          </span>
        </div>

        <main id="main-content" className={className}>
          {children}
        </main>
      </div>

      {showFooter && <SiteFooter />}
    </div>
  );
}
