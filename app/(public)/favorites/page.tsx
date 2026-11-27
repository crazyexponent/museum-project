import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import FavoritesList from "@/features/favorites/FavoritesList";
import { getAllArtifacts } from "@/lib/artifacts";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved artifacts from the Heritage museum.",
};

export default async function FavoritesPage() {
  const artifacts = await getAllArtifacts();

  return (
    <div className="container-page page-top flex flex-col gap-10 pb-12">
      <SectionHeading
        as="h1"
        eyebrow="Your collection"
        title="Favorites"
        subtitle="Artifacts you saved on this device."
      />
      <FavoritesList artifacts={artifacts} />
    </div>
  );
}
