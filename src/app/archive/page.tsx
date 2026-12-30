import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ArchiveClient } from "@/components/ArchiveClient";

export const metadata: Metadata = {
  title: "Archive",
  description:
    "3D topology studies, turntable experiments, UV packing checks, and software tools used by Sumaiya Khatun.",
};

export default function ArchivePage() {
  return (
    <PageShell>
      <ArchiveClient />
    </PageShell>
  );
}
