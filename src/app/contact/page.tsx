import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Sumaiya Khatun about 3D modeling, interior assets, architectural visualization, or studio opportunities. Based in Jadavpur, Kolkata.",
};

export default function ContactPage() {
  return (
    <PageShell showFooter={false}>
      <ContactClient />
    </PageShell>
  );
}
