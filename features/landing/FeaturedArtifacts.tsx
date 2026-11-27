import ArtifactCard from "@/components/artifact/ArtifactCard";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import { ROUTES } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

export default function FeaturedArtifacts({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section
      className="container-page flex flex-col gap-10 py-24"
      aria-labelledby="featured-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Highlights"
          title="Featured artifacts"
          subtitle="Six objects that tell the story of the museum."
        />
        <Button href={ROUTES.explore} variant="ghost">
          View the full collection
        </Button>
      </div>
      <span id="featured-title" className="sr-only">
        Featured artifacts
      </span>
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
