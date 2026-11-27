import type { Metadata } from "next";
import ARExperience from "@/features/ar/ARExperience";
import { getAllArtifacts } from "@/lib/artifacts";

export const metadata: Metadata = {
  title: "AR Guide",
  description:
    "Scan an exhibit QR code with your camera to see its story appear over the live view.",
};

interface ARPageProps {
  searchParams: Promise<{ artifact?: string }>;
}

export default async function ARPage({ searchParams }: ARPageProps) {
  const [{ artifact }, artifacts] = await Promise.all([searchParams, getAllArtifacts()]);
  return <ARExperience artifacts={artifacts} initialArtifactId={artifact} />;
}
