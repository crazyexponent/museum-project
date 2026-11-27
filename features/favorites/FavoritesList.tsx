"use client";

import { Heart } from "lucide-react";
import ArtifactCard from "@/components/artifact/ArtifactCard";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { CardGridSkeleton } from "@/components/ui/Skeleton";
import { useFavorites } from "@/context/FavoritesContext";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import { ROUTES } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

export default function FavoritesList({ artifacts }: { artifacts: Artifact[] }) {
  const { favorites, ready } = useFavorites();

  if (!ready) return <CardGridSkeleton count={3} />;

  const saved = favorites
    .map((id) => artifacts.find((artifact) => artifact.id === id))
    .filter((artifact): artifact is Artifact => Boolean(artifact));

  if (saved.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="No saved artifacts yet"
        message="Tap the heart on any artifact to keep it here for later."
        action={<Button href={ROUTES.explore}>Explore the collection</Button>}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-muted" aria-live="polite">
        {saved.length} saved {saved.length === 1 ? "artifact" : "artifacts"}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {saved.map((artifact) => (
          <ArtifactCard
            key={artifact.id}
            artifact={artifact}
            actionSlot={<FavoriteButton id={artifact.id} name={artifact.name} />}
          />
        ))}
      </div>
    </div>
  );
}
