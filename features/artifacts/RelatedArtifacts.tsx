import ArtifactCard from "@/components/artifact/ArtifactCard";
import SectionHeading from "@/components/ui/SectionHeading";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import type { Artifact } from "@/types/artifact";

export default function RelatedArtifacts({ artifacts }: { artifacts: Artifact[] }) {
  if (artifacts.length === 0) return null;

  return (
    <section className="flex flex-col gap-8" aria-labelledby="related-heading">
      <SectionHeading
        eyebrow="Keep exploring"
        title="Related artifacts"
        subtitle="Objects connected by place, period or story."
      />
      <div id="related-heading" className="sr-only">
        Related artifacts
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {artifacts.map((artifact) => (
          <ArtifactCard
            key={artifact.id}
            artifact={artifact}
            actionSlot={<FavoriteButton id={artifact.id} name={artifact.name} />}
          />
        ))}
      </div>
    </section>
  );
}
