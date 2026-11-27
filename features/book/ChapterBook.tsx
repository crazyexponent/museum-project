"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import AudioPlayer from "@/features/audio/AudioPlayer";
import BookEngine, { type BookPage } from "@/features/book/BookEngine";
import type { Chapter } from "@/lib/chapters";
import { artifactPath, arPath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.72em] font-medium uppercase tracking-[0.32em] text-[#8c5a2b]">
      {children}
    </p>
  );
}

function Ornament({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block text-center text-[1.4em] leading-none text-[#8c5a2b] ${className ?? ""}`}
    >
      ❦
    </span>
  );
}

function PageHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-[5%] flex flex-col gap-[0.5em] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 className="font-serif text-[1.9em] font-semibold leading-tight text-[#2b1a0a]">
        {title}
      </h3>
      <Ornament />
    </header>
  );
}

const linkClass =
  "inline-flex items-center rounded-sm border border-[#7a2e1b]/70 px-[0.9em] py-[0.45em] text-[0.72em] font-medium uppercase tracking-[0.2em] text-[#7a2e1b] transition-colors hover:bg-[#7a2e1b] hover:text-[#f2e6c4]";

function Plate({ artifact, number }: { artifact: Artifact; number: number }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[4%] text-center">
      <Eyebrow>{`Plate ${number}`}</Eyebrow>
      <div className="w-full border-[0.3em] border-double border-[#7a5a2e] bg-[#cdb98a] p-[0.35em] shadow-[0_0.4em_1em_rgb(60_35_10/0.35)]">
        <div className="relative aspect-4/3 w-full overflow-hidden">
          <Image
            src={artifact.image.src}
            alt={artifact.image.alt}
            fill
            sizes="(min-width: 820px) 24vw, 80vw"
            className="object-cover [filter:sepia(0.22)_contrast(1.04)]"
          />
        </div>
      </div>
      <p className="font-serif text-[1.35em] font-semibold leading-snug text-[#2b1a0a]">
        {artifact.name}
      </p>
      <p className="text-[0.72em] uppercase tracking-[0.22em] text-[#8c5a2b]">
        {artifact.period} · {artifact.date}
      </p>
      <p className="font-serif text-[1em] italic leading-snug text-[#3a2410]">
        {artifact.summary}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-[0.6em]">
        <Link href={artifactPath(artifact.id)} className={linkClass}>
          Read more
        </Link>
        <Link href={arPath(artifact.id)} className={linkClass}>
          View in AR
        </Link>
      </div>
    </div>
  );
}

function Dossier({ artifact }: { artifact: Artifact }) {
  return (
    <>
      <PageHeading eyebrow={artifact.category} title={artifact.name} />
      <AudioPlayer
        variant="compact"
        artifactId={artifact.id}
        title={artifact.name}
        className="mb-[1.2em]"
      />
      <p className="text-justify font-serif text-[1em] leading-[1.55] text-[#2b1a0a] hyphens-auto first-letter:float-left first-letter:mr-[0.08em] first-letter:font-serif first-letter:text-[3.2em] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-[#7a2e1b]">
        {artifact.description}
      </p>
      <blockquote className="mt-[1.2em] border-l-[0.2em] border-[#7a2e1b] pl-[1em] font-serif text-[1em] italic leading-[1.5] text-[#3a2410]">
        {artifact.significance}
      </blockquote>
    </>
  );
}

function Story({
  chapter,
  index,
  artifact,
}: {
  chapter: Chapter;
  index: number;
  artifact: Artifact | undefined;
}) {
  const story = chapter.stories[index];
  return (
    <>
      <PageHeading eyebrow={`Tale ${index + 1}`} title={story.title} />
      <p className="text-justify font-serif text-[1.08em] leading-[1.6] text-[#2b1a0a] hyphens-auto first-letter:float-left first-letter:mr-[0.08em] first-letter:font-serif first-letter:text-[3.4em] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-[#7a2e1b]">
        {story.text}
      </p>
      {artifact ? (
        <Link
          href={artifactPath(artifact.id)}
          className="mt-[1.4em] flex items-center gap-[1em] border-t border-dotted border-[#8c5a2b]/60 pt-[1em]"
        >
          <span className="relative block h-[4.2em] w-[5.6em] shrink-0 overflow-hidden border border-[#7a5a2e]">
            <Image
              src={artifact.image.src}
              alt={artifact.image.alt}
              fill
              sizes="120px"
              className="object-cover [filter:sepia(0.22)]"
            />
          </span>
          <span className="flex flex-col gap-[0.2em]">
            <span className="text-[0.66em] uppercase tracking-[0.25em] text-[#8c5a2b]">
              From the collection
            </span>
            <span className="font-serif text-[1.1em] font-semibold text-[#2b1a0a]">
              {artifact.name}
            </span>
          </span>
        </Link>
      ) : null}
    </>
  );
}

function buildPages(
  chapter: Chapter,
  artifacts: Artifact[],
  onOpenCollection: (gallery: Chapter["id"]) => void,
): BookPage[] {
  const paper = (key: string, node: ReactNode): BookPage => ({ key, kind: "paper", node });
  const story = (i: number) =>
    paper(
      `story-${i}`,
      <Story chapter={chapter} index={i} artifact={artifacts[i % Math.max(artifacts.length, 1)]} />,
    );
  const pair = (artifact: Artifact, i: number): BookPage[] => [
    paper(`plate-${artifact.id}`, <Plate artifact={artifact} number={i + 1} />),
    paper(`dossier-${artifact.id}`, <Dossier artifact={artifact} />),
  ];

  const hero = artifacts.find((item) => item.id === chapter.heroArtifactId) ?? artifacts[0];
  const facts = [...chapter.facts, ...(hero?.facts[0] ? [hero.facts[0]] : [])];

  const pages: BookPage[] = [
    {
      key: "cover",
      kind: "cover-front",
      node: (
        <div className="book-cover-frame">
          <p className="book-gilt text-[0.8em] font-medium uppercase tracking-[0.35em]">
            Chapter {chapter.numeral}
          </p>
          <span aria-hidden="true" className="book-gilt text-[1.8em] leading-none">
            ❦
          </span>
          <h3 className="book-gilt font-serif text-[2.7em] font-semibold leading-[1.05]">
            {chapter.title}
          </h3>
          <span aria-hidden="true" className="book-gilt text-[1.8em] leading-none">
            ❦
          </span>
          <p className="book-gilt font-serif text-[1.2em] italic">{chapter.span}</p>
          <p className="book-gilt mt-[6%] text-[0.7em] uppercase tracking-[0.4em] opacity-80">
            Heritage
          </p>
        </div>
      ),
    },
    paper(
      "epigraph",
      <div className="flex h-full flex-col items-center justify-center gap-[1.4em] text-center">
        <Eyebrow>{`Chapter ${chapter.numeral}`}</Eyebrow>
        <Ornament className="text-[2em]" />
        <blockquote className="font-serif text-[1.7em] italic leading-[1.35] text-[#2b1a0a]">
          “{chapter.epigraph}”
        </blockquote>
        <p className="text-[0.72em] uppercase tracking-[0.28em] text-[#8c5a2b]">
          {chapter.epigraphSource}
        </p>
      </div>,
    ),
    paper(
      "introduction",
      <>
        <PageHeading eyebrow="Introduction" title={chapter.title} />
        <div className="flex flex-col gap-[1em]">
          {chapter.introduction.map((text, i) => (
            <p
              key={text}
              className={`text-justify font-serif text-[1.02em] leading-[1.55] text-[#2b1a0a] hyphens-auto ${
                i === 0
                  ? "first-letter:float-left first-letter:mr-[0.08em] first-letter:font-serif first-letter:text-[3.2em] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-[#7a2e1b]"
                  : ""
              }`}
            >
              {text}
            </p>
          ))}
        </div>
      </>,
    ),
    paper(
      "timeline",
      <>
        <PageHeading eyebrow="Across the ages" title="Timeline" />
        <ol className="flex flex-col">
          {chapter.timeline.map((item) => (
            <li
              key={item.year}
              className="flex flex-col gap-[0.15em] border-b border-dotted border-[#8c5a2b]/60 py-[0.65em]"
            >
              <span className="text-[0.72em] uppercase tracking-[0.25em] text-[#7a2e1b]">
                {item.year}
              </span>
              <span className="font-serif text-[1.05em] leading-snug text-[#2b1a0a]">
                {item.event}
              </span>
            </li>
          ))}
        </ol>
      </>,
    ),
    story(0),
  ];

  const list = artifacts.slice(0, 4);
  list.slice(0, 2).forEach((artifact, i) => pages.push(...pair(artifact, i)));
  if (chapter.stories.length > 2) {
    pages.push(story(1), story(2));
  } else if (chapter.stories.length > 1) {
    pages.push(story(1));
    pages.push(paper("story-fill", <div />));
  }
  list.slice(2).forEach((artifact, i) => pages.push(...pair(artifact, i + 2)));

  pages.push(
    paper(
      "facts",
      <>
        <PageHeading eyebrow="Worth knowing" title="Interesting facts" />
        <ol className="flex flex-col gap-[1em]">
          {facts.map((fact, i) => (
            <li key={fact} className="flex gap-[0.8em]">
              <span className="font-serif text-[1.9em] leading-none text-[#7a2e1b]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif text-[1em] leading-[1.45] text-[#2b1a0a]">{fact}</p>
            </li>
          ))}
        </ol>
      </>,
    ),
    paper(
      "collection",
      <>
        <PageHeading eyebrow="Continue the journey" title="The collection" />
        <ul className="mb-[1.4em] flex flex-col">
          {artifacts.map((artifact) => (
            <li key={artifact.id} className="border-b border-dotted border-[#8c5a2b]/60">
              <Link
                href={artifactPath(artifact.id)}
                className="flex items-baseline justify-between gap-[1em] py-[0.55em] transition-colors hover:text-[#7a2e1b]"
              >
                <span className="font-serif text-[1.08em] text-[#2b1a0a]">{artifact.name}</span>
                <span className="text-[0.66em] uppercase tracking-[0.2em] text-[#8c5a2b]">
                  {artifact.date}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onOpenCollection(chapter.id)}
            className="rounded-sm border border-[#7a2e1b] bg-[#7a2e1b] px-[1.4em] py-[0.7em] text-[0.78em] font-medium uppercase tracking-[0.22em] text-[#f2e6c4] transition-colors hover:bg-[#5a1f10]"
          >
            Open the {chapter.title} collection
          </button>
        </div>
      </>,
    ),
  );

  if ((pages.length + 1) % 2 !== 0) {
    pages.push(
      paper(
        "endpaper",
        <div className="flex h-full flex-col items-center justify-center gap-[1em]">
          <Ornament className="text-[2.4em]" />
          <Eyebrow>Finis</Eyebrow>
        </div>,
      ),
    );
  }

  pages.push({
    key: "back-cover",
    kind: "cover-back",
    node: (
      <div className="book-cover-frame">
        <span aria-hidden="true" className="book-gilt text-[3em] leading-none">
          ❦
        </span>
      </div>
    ),
  });

  return pages;
}

interface ChapterBookProps {
  chapter: Chapter;
  artifacts: Artifact[];
  onOpenCollection: (gallery: Chapter["id"]) => void;
}

export default function ChapterBook({ chapter, artifacts, onOpenCollection }: ChapterBookProps) {
  return (
    <BookEngine
      pages={buildPages(chapter, artifacts, onOpenCollection)}
      label={`${chapter.title} illustrated chapter book`}
      theme={chapter.theme}
    />
  );
}
