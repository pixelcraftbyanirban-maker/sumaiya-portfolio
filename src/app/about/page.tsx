import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sumaiya Khatun — aspiring 3D Modeling Artist studying at CAD Centre, Jadavpur University, Kolkata.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <AboutClient />
    </PageShell>
  );
}
