"use client";

import ArtifactCard from "@/components/artifact/ArtifactCard";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import type { Artifact } from "@/types/artifact";

interface ArtifactGridProps {
  artifacts: Artifact[];
  onQuickView: (artifact: Artifact) => void;
}

export default function ArtifactGrid({ artifacts, onQuickView }: ArtifactGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {artifacts.map((artifact, index) => (
        <ArtifactCard
          key={artifact.id}
          artifact={artifact}
          priority={index < 3}
          onQuickView={onQuickView}
          actionSlot={<FavoriteButton id={artifact.id} name={artifact.name} />}
        />
      ))}
    </div>
  );
}
