import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WorkShowcaseClient } from "@/components/WorkShowcaseClient";
import type { ModelId } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected 3D interior, product visualization, and hard-surface prop modeling works by Sumaiya Khatun.",
};

const VALID_MODELS: ModelId[] = [
  "drone",
  "kitchen",
  "toaster",
  "livingroom",
  "hammer",
  "axe",
];

export default async function WorkPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string }>;
}) {
  const params = await searchParams;
  const candidate = params?.model as ModelId | undefined;
  const initialModelId =
    candidate && VALID_MODELS.includes(candidate) ? candidate : undefined;

  return (
    <PageShell>
      <WorkShowcaseClient initialModelId={initialModelId} />
    </PageShell>
  );
}
