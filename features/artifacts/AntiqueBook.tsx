"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import Button from "@/components/ui/Button";
import { getGallery } from "@/lib/galleries";
import { cn } from "@/lib/utils";
import type { Artifact } from "@/types/artifact";

const TURN_MS = 1100;
const SINGLE_QUERY = "(max-width: 819px)";

type PageKind = "cover-front" | "cover-back" | "paper";

interface BookPage {
  key: string;
  kind: PageKind;
  node: ReactNode;
}

interface TurnState {
  leaf: number;
  dir: 1 | -1;
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia(SINGLE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getSnapshot = () => window.matchMedia(SINGLE_QUERY).matches;
const getServerSnapshot = () => false;

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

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
      className={cn(
        "block text-center text-[1.4em] leading-none text-[#8c5a2b]",
        className,
      )}
    >
      ❦
    </span>
  );
}

function PageHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-[6%] flex flex-col gap-[0.5em] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h3 className="font-serif text-[2em] font-semibold leading-tight text-[#2b1a0a]">
        {title}
      </h3>
      <Ornament />
    </header>
  );
}

function buildPages(artifact: Artifact, galleryName: string): BookPage[] {
  const details = [
    { label: "Gallery", value: galleryName },
    { label: "Period", value: artifact.period },
    { label: "Date", value: artifact.date },
    { label: "Origin", value: artifact.origin },
    { label: "Category", value: artifact.category },
  ];

  const pages: BookPage[] = [
    {
      key: "cover",
      kind: "cover-front",
      node: (
        <div className="book-cover-frame">
          <p className="book-gilt text-[0.8em] font-medium uppercase tracking-[0.35em]">
            {galleryName}
          </p>
          <span aria-hidden="true" className="book-gilt text-[1.8em] leading-none">
            ❦
          </span>
          <h3 className="book-gilt font-serif text-[2.9em] font-semibold leading-[1.05]">
            {artifact.name}
          </h3>
          <span aria-hidden="true" className="book-gilt text-[1.8em] leading-none">
            ❦
          </span>
          <p className="book-gilt font-serif text-[1.25em] italic">
            {artifact.period} · {artifact.date}
          </p>
          <p className="book-gilt mt-[6%] text-[0.7em] uppercase tracking-[0.4em] opacity-80">
            Heritage
          </p>
        </div>
      ),
    },
    {
      key: "frontispiece",
      kind: "paper",
      node: (
        <div className="flex h-full flex-col items-center justify-center gap-[5%] text-center">
          <Eyebrow>Frontispiece</Eyebrow>
          <div className="w-full border-[0.3em] border-double border-[#7a5a2e] bg-[#cdb98a] p-[0.35em] shadow-[0_0.4em_1em_rgb(60_35_10/0.35)]">
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={artifact.image.src}
                alt={artifact.image.alt}
                fill
                sizes="(min-width: 820px) 24vw, 80vw"
                className="object-cover [filter:sepia(0.45)_contrast(1.05)_saturate(0.85)]"
              />
            </div>
          </div>
          <p className="font-serif text-[1.25em] italic leading-snug text-[#3a2410]">
            {artifact.name}
          </p>
          <p className="text-[0.75em] text-[#6b4a22]">
            Image: {artifact.image.credit} ({artifact.image.license})
          </p>
        </div>
      ),
    },
    {
      key: "story",
      kind: "paper",
      node: (
        <>
          <PageHeading eyebrow="The story" title="About this artifact" />
          <p className="text-justify font-serif text-[1.18em] leading-[1.6] text-[#2b1a0a] hyphens-auto first-letter:float-left first-letter:mr-[0.08em] first-letter:font-serif first-letter:text-[3.4em] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-[#7a2e1b]">
            {artifact.description}
          </p>
        </>
      ),
    },
    {
      key: "significance",
      kind: "paper",
      node: (
        <>
          <PageHeading eyebrow="Why it matters" title="Historical significance" />
          <blockquote className="border-l-[0.2em] border-[#7a2e1b] pl-[1em] font-serif text-[1.3em] italic leading-[1.55] text-[#2b1a0a]">
            {artifact.significance}
          </blockquote>
        </>
      ),
    },
    ...chunk(artifact.facts, 2).map<BookPage>((group, groupIndex) => ({
      key: `facts-${groupIndex}`,
      kind: "paper",
      node: (
        <>
          <PageHeading
            eyebrow="Worth knowing"
            title={groupIndex === 0 ? "Interesting facts" : "More curiosities"}
          />
          <ol className="flex flex-col gap-[1.2em]">
            {group.map((fact, factIndex) => (
              <li key={fact} className="flex gap-[0.9em]">
                <span className="font-serif text-[2.2em] leading-none text-[#7a2e1b]">
                  {String(groupIndex * 2 + factIndex + 1).padStart(2, "0")}
                </span>
                <p className="font-serif text-[1.15em] leading-[1.5] text-[#2b1a0a]">
                  {fact}
                </p>
              </li>
            ))}
          </ol>
        </>
      ),
    })),
    {
      key: "catalogue",
      kind: "paper",
      node: (
        <>
          <PageHeading eyebrow="Catalogue entry" title="Particulars" />
          <dl className="flex flex-col">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-[1em] border-b border-dotted border-[#8c5a2b]/60 py-[0.7em]"
              >
                <dt className="text-[0.72em] uppercase tracking-[0.25em] text-[#8c5a2b]">
                  {item.label}
                </dt>
                <dd className="text-right font-serif text-[1.15em] text-[#2b1a0a]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </>
      ),
    },
  ];

  if ((pages.length + 1) % 2 !== 0) {
    pages.push({
      key: "endpaper",
      kind: "paper",
      node: (
        <div className="flex h-full flex-col items-center justify-center gap-[1em]">
          <Ornament className="text-[2.4em]" />
          <Eyebrow>Finis</Eyebrow>
        </div>
      ),
    });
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

interface FaceProps {
  page: BookPage;
  face: "front" | "back";
  side: "left" | "right";
  folio: number;
  hidden: boolean;
}

function Face({ page, face, side, folio, hidden }: FaceProps) {
  const isCover = page.kind !== "paper";
  return (
    <div
      className={cn(
        "book-face",
        face === "front" ? "book-face-front" : "book-face-back",
        isCover ? "book-cover" : "book-paper",
      )}
      data-side={side}
      aria-hidden={hidden}
    >
      {isCover ? (
        page.node
      ) : (
        <div className="book-body">
          <div className="book-content">{page.node}</div>
          <p className="mt-[3%] text-center font-serif text-[0.95em] tracking-[0.3em] text-[#6b4a22]">
            {folio}
          </p>
        </div>
      )}
    </div>
  );
}

export default function AntiqueBook({ artifact }: { artifact: Artifact }) {
  const single = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const galleryName = getGallery(artifact.gallery).name;
  const pages = buildPages(artifact, galleryName);
  const max = single ? pages.length - 1 : pages.length / 2;

  const [state, setState] = useState({ single: false, index: 0 });
  const [turn, setTurn] = useState<TurnState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const bookRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  const index = state.single === single ? Math.min(state.index, max) : 0;

  useEffect(() => () => clearTimeout(timer.current), []);

  const go = useCallback(
    (dir: 1 | -1) => {
      const next = index + dir;
      if (turn || next < 0 || next > max) return;
      setState({ single, index: next });
      setTurn({ leaf: dir === 1 ? index : next, dir });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setTurn(null), TURN_MS);
    },
    [index, max, single, turn],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
      return;
    }
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) return;
    if (index === 0) return go(1);
    if (index === max) return go(-1);
    const rect = bookRef.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (event.clientX - rect.left) / rect.width;
    go(ratio < (single ? 0.3 : 0.5) ? -1 : 1);
  };

  const leaves = single
    ? pages.map((page, k) => ({
        front: page,
        back: null as BookPage | null,
        frontNo: k,
        backNo: -1,
      }))
    : Array.from({ length: pages.length / 2 }, (_, k) => ({
        front: pages[2 * k],
        back: pages[2 * k + 1] as BookPage | null,
        frontNo: 2 * k,
        backNo: 2 * k + 1,
      }));

  const total = leaves.length;
  const position = index === 0 ? "start" : index === max ? "end" : "open";
  const counter = single
    ? `Page ${index + 1} of ${max + 1}`
    : index === 0
      ? "Cover"
      : index === max
        ? "Back cover"
        : `Pages ${index * 2 - 1}–${index * 2}`;

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="book-stage w-full"
        tabIndex={0}
        role="group"
        aria-roledescription="book"
        aria-label={`${artifact.name} illustrated book`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
      >
        <div
          ref={bookRef}
          className="book"
          data-mode={single ? "single" : "spread"}
          data-pos={position}
        >
          <div className="book-shadow" aria-hidden="true" />
          <div
            className="book-stack"
            data-side="left"
            data-visible={index > 0}
            aria-hidden="true"
          />
          <div
            className="book-stack"
            data-side="right"
            data-visible={index < max}
            aria-hidden="true"
          />
          {leaves.map((leaf, k) => {
            const flipped = k < index;
            const turning = turn?.leaf === k;
            const zIndex = turning ? total + 1 : flipped ? k + 1 : total - k;
            const depth = turning ? 0 : flipped ? -(total - k) * 0.5 : -k * 0.5;
            const frontHidden = !turning && !(k === index && !flipped);
            const backHidden = !turning && !(k === index - 1 && flipped);
            return (
              <div
                key={leaf.front.key}
                className="book-leaf"
                data-flipped={flipped}
                data-turn={turning ? (turn.dir === 1 ? "fwd" : "back") : undefined}
                style={{ zIndex, "--lz": `${depth}px` } as CSSProperties}
              >
                <Face
                  page={leaf.front}
                  face="front"
                  side="right"
                  folio={leaf.frontNo}
                  hidden={frontHidden}
                />
                {leaf.back ? (
                  <Face
                    page={leaf.back}
                    face="back"
                    side="left"
                    folio={leaf.backNo}
                    hidden={backHidden}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => go(-1)}
          disabled={index === 0 || turn !== null}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Back
        </Button>
        <p
          className="min-w-28 text-center text-xs uppercase tracking-[0.25em] text-gold"
          aria-live="polite"
        >
          {counter}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => go(1)}
          disabled={index === max || turn !== null}
          aria-label="Next page"
        >
          Turn
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
