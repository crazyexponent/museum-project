"use client";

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
import { cn } from "@/lib/utils";

const TURN_MS = 1100;
const SINGLE_QUERY = "(max-width: 819px)";

export type PageKind = "cover-front" | "cover-back" | "paper";

export interface BookPage {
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
      inert={hidden}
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

interface BookEngineProps {
  pages: BookPage[];
  label: string;
  theme?: string;
}

export default function BookEngine({ pages, label, theme }: BookEngineProps) {
  const single = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const max = single ? pages.length - 1 : pages.length / 2;

  const [state, setState] = useState({ single: false, index: 0 });
  const [turn, setTurn] = useState<TurnState | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const bookRef = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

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
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      ignore: Boolean(target.closest("a,button")),
    };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.ignore) return;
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
  const stackStyle = { "--stack-z": `${-(total * 0.5 + 2)}px` } as CSSProperties;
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
        aria-label={label}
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
          data-theme={theme}
        >
          <div className="book-shadow" aria-hidden="true" />
          <div
            className="book-stack"
            data-side="left"
            data-visible={index > 0}
            aria-hidden="true"
            style={stackStyle}
          />
          <div
            className="book-stack"
            data-side="right"
            data-visible={index < max}
            aria-hidden="true"
            style={stackStyle}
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
