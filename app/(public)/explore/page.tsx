import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ExploreExperience from "@/features/book/ExploreExperience";
import type { Filters } from "@/features/explorer/hooks/useArtifactFilters";
import { getPeriods, parseArtifactQuery } from "@/lib/artifact-query";
import { getAllArtifacts } from "@/lib/artifacts";

export const metadata: Metadata = {
  title: "Explore the Collection",
  description:
    "Search and filter artifacts from Ancient Egypt, the Indus Valley, medieval India and Sikh heritage.",
};

interface ExplorePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const query = parseArtifactQuery(await searchParams);
  const [everything, initialArtifacts] = await Promise.all([
    getAllArtifacts(),
    getAllArtifacts(query),
  ]);

  const initialFilters: Filters = {
    q: query.q ?? "",
    gallery: query.gallery ?? "",
    category: query.category ?? "",
    period: query.period ?? "",
    sort: query.sort ?? "",
  };

  return (
    <div className="container-page page-top flex flex-col gap-10 pb-12">
      <SectionHeading
        as="h1"
        eyebrow="The museum"
        title="Explore the collection"
        subtitle="Walk through four chapters of history, then search the full collection."
      />
      <ExploreExperience
        artifacts={everything}
        initialArtifacts={initialArtifacts}
        initialFilters={initialFilters}
        periods={getPeriods(everything)}
      />
    </div>
  );
}
