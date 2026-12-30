import type { Metadata } from "next";
import { Oswald, IBM_Plex_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { ARTIST_PROFILE } from "@/data/portfolio";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${ARTIST_PROFILE.name} — ${ARTIST_PROFILE.role}`,
    template: `%s — ${ARTIST_PROFILE.name}`,
  },
  description:
    "3D Modeling Artist portfolio for Sumaiya Khatun — hard-surface modeling, architectural 3D studies, interior elements, and product visualization based in Jadavpur, Kolkata.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${ibmPlexMono.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-paper)] text-[#111111] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111111] focus:text-[#faf9f5] focus:font-mono-body focus:text-xs"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
