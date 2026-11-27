import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionHeading from "@/components/ui/SectionHeading";
import ArtifactHero from "@/features/artifacts/ArtifactHero";
import AntiqueBook from "@/features/artifacts/AntiqueBook";
import RelatedArtifacts from "@/features/artifacts/RelatedArtifacts";
import { getAllArtifacts, getArtifactById, getRelatedArtifacts } from "@/lib/artifacts";

export const revalidate = 3600;

interface ArtifactPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const artifacts = await getAllArtifacts();
  return artifacts.map((artifact) => ({ id: artifact.id }));
}

export async function generateMetadata({ params }: ArtifactPageProps): Promise<Metadata> {
  const { id } = await params;
  const artifact = await getArtifactById(id);
  if (!artifact) return { title: "Artifact not found" };

  return {
    title: artifact.name,
    description: artifact.summary,
    openGraph: {
      title: artifact.name,
      description: artifact.summary,
      images: [{ url: artifact.image.src, alt: artifact.image.alt }],
    },
  };
}

export default async function ArtifactPage({ params }: ArtifactPageProps) {
  const { id } = await params;
  const artifact = await getArtifactById(id);
  if (!artifact) notFound();

  const related = await getRelatedArtifacts(artifact.id, 3);

  return (
    <div className="container-page page-top flex flex-col gap-16 pb-12">
      <ArtifactHero artifact={artifact} />

      <section className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="The journal"
          title="Turn the pages"
          subtitle="The story, significance and curiosities of this artifact, bound in one volume."
        />
        <AntiqueBook artifact={artifact} />
      </section>

      <RelatedArtifacts artifacts={related} />
    </div>
  );
}
