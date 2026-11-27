"use client";

import { useCallback, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ChapterBook from "@/features/book/ChapterBook";
import ChapterOpening from "@/features/book/ChapterOpening";
import ExplorerClient from "@/features/explorer/ExplorerClient";
import type { Filters } from "@/features/explorer/hooks/useArtifactFilters";
import { filterArtifacts } from "@/lib/artifact-query";
import { CHAPTERS, getChapter } from "@/lib/chapters";
import { cn } from "@/lib/utils";
import type { Artifact, GalleryId } from "@/types/artifact";

interface ExploreExperienceProps {
  artifacts: Artifact[];
  initialArtifacts: Artifact[];
  initialFilters: Filters;
  periods: string[];
}

interface CollectionTarget {
  nonce: number;
  gallery: GalleryId | null;
}

export default function ExploreExperience({
  artifacts,
  initialArtifacts,
  initialFilters,
  periods,
}: ExploreExperienceProps) {
  const [chapterId, setChapterId] = useState<GalleryId>(
    initialFilters.gallery || CHAPTERS[0].id,
  );
  const [opened, setOpened] = useState(false);
  const [target, setTarget] = useState<CollectionTarget>({ nonce: 0, gallery: null });

  const chapter = getChapter(chapterId);
  const chapterArtifacts = artifacts
    .filter((item) => item.gallery === chapter.id)
    .sort((a, b) => a.yearSort - b.yearSort);
  const hero =
    chapterArtifacts.find((item) => item.id === chapter.heroArtifactId) ?? chapterArtifacts[0];

  const selectChapter = (id: GalleryId) => {
    if (id === chapterId) return;
    setChapterId(id);
    setOpened(false);
  };

  const finishOpening = useCallback(() => setOpened(true), []);

  const openCollection = useCallback((gallery: GalleryId) => {
    setTarget((current) => ({ nonce: current.nonce + 1, gallery }));
    setTimeout(() => {
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }, []);

  const collectionFilters: Filters = target.gallery
    ? { q: "", gallery: target.gallery, category: "", period: "", sort: "" }
    : initialFilters;
  const collectionArtifacts = target.gallery
    ? filterArtifacts(artifacts, { gallery: target.gallery })
    : initialArtifacts;

  return (
    <div className="flex flex-col gap-16">
      <section
        className="chapter-stage flex flex-col gap-8 rounded-lg p-4 sm:p-8"
        data-theme={chapter.theme}
        aria-label="Historical chapters"
      >
        <SectionHeading
          eyebrow="The chronicle"
          title="Four chapters of human history"
          subtitle="Step inside a chapter, turn its pages and follow the story from the first light of a civilization to the artifacts it left behind."
        />

        <div
          className="grid grid-cols-2 gap-3 lg:grid-cols-4"
          role="group"
          aria-label="Choose a chapter"
        >
          {CHAPTERS.map((item) => {
            const active = item.id === chapterId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectChapter(item.id)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col items-start gap-1 rounded-md border px-4 py-3 text-left transition-colors",
                  active
                    ? "border-gold bg-gold/15"
                    : "border-gold/20 bg-surface/60 hover:border-gold/60",
                )}
              >
                <span className="font-serif text-lg text-gold">{item.numeral}</span>
                <span className="font-serif text-lg leading-tight text-ivory">{item.title}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-muted">{item.span}</span>
              </button>
            );
          })}
        </div>

        {opened ? (
          <div key={`book-${chapter.id}`} className="chapter-book-in">
            <ChapterBook
              chapter={chapter}
              artifacts={chapterArtifacts}
              onOpenCollection={openCollection}
            />
          </div>
        ) : (
          <ChapterOpening
            key={`open-${chapter.id}`}
            chapter={chapter}
            artifact={hero}
            onDone={finishOpening}
          />
        )}
      </section>

      <section id="collection" className="flex scroll-mt-24 flex-col gap-8">
        <SectionHeading
          eyebrow="The collection"
          title="Search every artifact"
          subtitle="Search by name, filter by gallery, category or period, and open any artifact for its full story."
        />
        <ExplorerClient
          key={target.nonce}
          initialArtifacts={collectionArtifacts}
          initialFilters={collectionFilters}
          periods={periods}
        />
      </section>
    </div>
  );
}
