"use client";

import Image from "next/image";
import { useEffect } from "react";
import Button from "@/components/ui/Button";
import type { Chapter } from "@/lib/chapters";
import type { Artifact } from "@/types/artifact";

interface ChapterOpeningProps {
  chapter: Chapter;
  artifact: Artifact | undefined;
  onDone: () => void;
}

const HOLD_MS = 6200;

export default function ChapterOpening({ chapter, artifact, onDone }: ChapterOpeningProps) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(onDone, reduced ? 900 : HOLD_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  const letters = Array.from(chapter.title);

  return (
    <div
      className="chapter-open relative isolate flex min-h-120 w-full items-center justify-center overflow-hidden rounded-lg bg-black"
      data-theme={chapter.theme}
      role="region"
      aria-label={`Chapter ${chapter.numeral}: ${chapter.title}`}
    >
      {artifact ? (
        <div className="chapter-open-image absolute inset-0 -z-10">
          <Image
            src={artifact.image.src}
            alt=""
            fill
            priority
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="chapter-open-tint absolute inset-0 -z-10" aria-hidden="true" />
      <div className="chapter-open-dust absolute inset-0 -z-10" aria-hidden="true" />
      <div className="chapter-open-vignette absolute inset-0 -z-10" aria-hidden="true" />
      <div className="chapter-open-bars absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center gap-5 px-6 py-16 text-center">
        <p className="chapter-open-numeral text-xs font-medium uppercase tracking-[0.5em] text-gold sm:text-sm">
          Chapter {chapter.numeral}
        </p>
        <h3
          className="font-serif text-5xl font-semibold leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
          aria-label={chapter.title}
        >
          {letters.map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="chapter-open-letter inline-block"
              style={{ animationDelay: `${1.1 + i * 0.045}s` }}
            >
              {letter === " " ? " " : letter}
            </span>
          ))}
        </h3>
        <span className="chapter-open-rule block h-px w-40 bg-gold" aria-hidden="true" />
        <p className="chapter-open-span font-serif text-xl italic text-gold sm:text-2xl">
          {chapter.span}
        </p>
        <p className="chapter-open-epigraph max-w-xl font-serif text-lg italic leading-relaxed text-ivory/85">
          “{chapter.epigraph}”
        </p>
        <div className="chapter-open-cta mt-2">
          <Button variant="glass" onClick={onDone}>
            Open the book
          </Button>
        </div>
      </div>
    </div>
  );
}
