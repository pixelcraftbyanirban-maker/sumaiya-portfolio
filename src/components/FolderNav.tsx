"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ARTIST_PROFILE } from "@/data/portfolio";

interface TabDef {
  href: string;
  num: string;
  label: string;
  color: string;
}

const TABS: TabDef[] = [
  { href: "/work", num: "01", label: "WORK", color: "#ff6b42" },
  { href: "/archive", num: "02", label: "ARCHIVE", color: "#fef09a" },
  { href: "/about", num: "03", label: "ABOUT", color: "#bce0f4" },
  { href: "/contact", num: "04", label: "CONTACT", color: "#ffd4eb" },
];

export function FolderNav() {
  const pathname = usePathname();
  const activeTab = TABS.find(
    (tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`)
  );
  const pillColor = activeTab?.color ?? "#ffd4eb";

  return (
    <header className="w-full bg-[#efeeea] pt-3 sm:pt-4 px-3 sm:px-6 lg:px-10 select-none">
      <nav
        aria-label="Primary portfolio folder navigation"
        className="max-w-[1360px] mx-auto flex items-end justify-between gap-2 sm:gap-4"
      >
        <div className="flex items-end gap-1 sm:gap-2 min-w-0 flex-1 overflow-x-auto no-scrollbar">
          {/* Brand home pill */}
          <Link
            href="/"
            aria-label={`${ARTIST_PROFILE.name}, back to portfolio index`}
            style={{ backgroundColor: pillColor }}
            className="shrink-0 mb-2 sm:mb-2.5 mr-1 sm:mr-3 px-3 sm:px-4 py-1.5 rounded-full text-[#111111] font-mono-body text-[10px] sm:text-xs font-medium tracking-[0.06em] uppercase border border-[#111111]/15 transition-transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span className="sm:hidden">SUMAIYA</span>
            <span className="hidden sm:inline">{ARTIST_PROFILE.shortName}</span>
          </Link>

          {/* Folder Tabs */}
          <div className="flex items-end gap-0.5 sm:gap-1">
            {TABS.map((tab) => {
              const isActive = activeTab?.href === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={isActive ? "/" : tab.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={
                    isActive
                      ? `${tab.label} (current page — click to return to index)`
                      : `${tab.num} ${tab.label}`
                  }
                  style={{
                    backgroundColor: isActive ? "var(--bg-paper)" : tab.color,
                  }}
                  className={`group relative inline-flex items-center justify-center transition-all duration-150 whitespace-nowrap rounded-t-[13px] sm:rounded-t-[16px] ${
                    isActive
                      ? "px-3.5 sm:px-6 pt-2.5 sm:pt-3 pb-2 sm:pb-2.5 z-20 text-[#111111]"
                      : "px-2.5 sm:px-5 pt-2 pb-2 sm:pb-2.5 z-10 text-[#111111] hover:-translate-y-0.5 opacity-95 hover:opacity-100"
                  }`}
                >
                  {/* Subtle angled folder shoulder accents */}
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: isActive ? "var(--bg-paper)" : tab.color,
                    }}
                    className="hidden sm:block absolute bottom-0 -left-1.5 w-2.5 h-[72%] -skew-x-[16deg] rounded-tl-[6px] pointer-events-none"
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: isActive ? "var(--bg-paper)" : tab.color,
                    }}
                    className="hidden sm:block absolute bottom-0 -right-1.5 w-2.5 h-[72%] skew-x-[16deg] rounded-tr-[6px] pointer-events-none"
                  />

                  {isActive ? (
                    <span className="relative z-10 font-display text-lg sm:text-[26px] font-medium leading-none tracking-[0.01em] uppercase">
                      {tab.label}
                    </span>
                  ) : (
                    <span className="relative z-10 font-mono-body text-[10px] sm:text-xs font-medium tracking-[0.04em] uppercase">
                      <span className="hidden sm:inline mr-1 opacity-75">
                        {tab.num}
                      </span>
                      {tab.label}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <span className="hidden lg:inline-block mb-3 font-mono-body text-[10px] tracking-[0.14em] uppercase text-[#5d5c56] shrink-0">
          3D ARTIST · KOLKATA
        </span>
      </nav>
    </header>
  );
}
