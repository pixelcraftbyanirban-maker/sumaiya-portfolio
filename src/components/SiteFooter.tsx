import Link from "next/link";
import { ARTIST_PROFILE } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#111111]/12 bg-[var(--bg-paper)] px-5 sm:px-8 lg:px-14 py-10">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#111111]">
            SAY HELLO
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-body text-xs sm:text-sm text-[#111111]">
            <a
              href={`mailto:${ARTIST_PROFILE.email}`}
              className="underline decoration-[#111111]/30 underline-offset-4 hover:decoration-[#111111] transition-colors"
            >
              {ARTIST_PROFILE.email}
            </a>
            <a
              href={ARTIST_PROFILE.phoneHref}
              className="hover:underline underline-offset-4 text-[#3f3e3a]"
            >
              {ARTIST_PROFILE.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-body text-xs uppercase tracking-[0.06em]">
          <Link href="/work" className="hover:underline underline-offset-4">
            Work
          </Link>
          <Link href="/archive" className="hover:underline underline-offset-4">
            Archive
          </Link>
          <Link href="/about" className="hover:underline underline-offset-4">
            About
          </Link>
          <Link href="/contact" className="hover:underline underline-offset-4">
            Contact
          </Link>
          <a
            href={ARTIST_PROFILE.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            Behance ↗
          </a>
          <a
            href={ARTIST_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto mt-8 pt-5 border-t border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-body text-[11px] uppercase tracking-[0.12em] text-[#5d5c56]">
        <span>© 2026 {ARTIST_PROFILE.name} — {ARTIST_PROFILE.role}</span>
        <span>{ARTIST_PROFILE.location}, {ARTIST_PROFILE.country} · {ARTIST_PROFILE.versionStamp}</span>
      </div>
    </footer>
  );
}
