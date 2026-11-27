"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ArrowRight, Landmark } from "lucide-react";
import Button from "@/components/ui/Button";

const EXIT_MS = 1100;
const AUTO_ENTER_MS = 7000;
const TITLE_WORDS = ["Every", "Artifact", "Holds", "a", "Story."];
const DUST = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 53 + 7) % 100}%`,
  size: 2 + (index % 3),
  delay: `${(index % 7) * 0.7}s`,
  duration: `${7 + (index % 5) * 1.6}s`,
}));

let dismissedThisLoad = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function MuseumIntro() {
  const [open, setOpen] = useState(() => !dismissedThisLoad);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const leavingRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (leavingRef.current) return;
    leavingRef.current = true;
    const close = () => {
      dismissedThisLoad = true;
      setOpen(false);
      setLeaving(false);
    };
    if (prefersReducedMotion()) {
      close();
      return;
    }
    setLeaving(true);
    exitTimerRef.current = window.setTimeout(close, EXIT_MS);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.scrollTo(0, 0);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    rootRef.current
      ?.querySelector<HTMLElement>("[data-intro-enter]")
      ?.focus({ preventScroll: true });
    const autoTimer = window.setTimeout(finish, AUTO_ENTER_MS);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(autoTimer);
    };
  }, [open, finish]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      finish();
      return;
    }
    if (event.key !== "Tab") return;
    const first = rootRef.current?.querySelector<HTMLElement>("[data-intro-skip]");
    const last = rootRef.current?.querySelector<HTMLElement>("[data-intro-enter]");
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      data-intro-root=""
      data-state={leaving ? "leaving" : "open"}
      onKeyDown={handleKeyDown}
      className="intro-root fixed inset-0 z-50 overflow-hidden bg-charcoal print:hidden"
    >
      <div className="intro-backdrop absolute inset-0">
        <Image
          src="/images/intro/entrance.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="intro-shafts absolute inset-0" aria-hidden="true" />
      <div className="intro-glow absolute left-1/2 top-[52%] size-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
      <div className="intro-sweep absolute inset-0" aria-hidden="true" />

      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {DUST.map((mote, index) => (
          <span
            key={index}
            className="intro-dust absolute bottom-0 rounded-full bg-gold"
            style={{
              left: mote.left,
              width: mote.size,
              height: mote.size,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      <div className="intro-vignette absolute inset-0" aria-hidden="true" />
      <div className="intro-bars absolute inset-0" aria-hidden="true" />

      <div className="intro-fade absolute right-4 top-4 z-20 sm:right-8 sm:top-8">
        <Button
          data-intro-skip=""
          variant="glass"
          size="sm"
          onClick={finish}
          className="text-xs uppercase tracking-[0.2em]"
        >
          Skip Intro
        </Button>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div
          className="intro-rise flex flex-col items-center gap-5"
          style={{ ["--intro-delay" as string]: "0.7s" }}
        >
          <Landmark className="size-7 text-gold sm:size-8" aria-hidden="true" />
          <p className="intro-eyebrow text-[11px] font-medium uppercase text-gold sm:text-xs">
            Heritage Museum
          </p>
        </div>

        <div
          className="intro-line mt-6 h-px w-28 bg-linear-to-r from-transparent via-gold to-transparent sm:w-48"
          style={{ ["--intro-delay" as string]: "1.1s" }}
        />

        <h1
          id="intro-title"
          className="intro-title mt-6 flex max-w-5xl flex-wrap justify-center gap-x-[0.28em] font-serif text-5xl font-medium leading-[1.05] text-ivory sm:mt-8 sm:text-7xl lg:text-8xl"
        >
          {TITLE_WORDS.map((word, index) => (
            <span key={word} className="intro-word-mask">
              <span
                className="intro-word"
                style={{ ["--intro-delay" as string]: `${1.4 + index * 0.2}s` }}
              >
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div
          className="intro-rise mt-10 sm:mt-14"
          style={{ ["--intro-delay" as string]: "2.4s" }}
        >
          <button
            type="button"
            data-intro-enter=""
            onClick={finish}
            className="intro-enter group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden px-9 font-serif text-base font-semibold uppercase tracking-[0.3em] text-charcoal sm:px-12 sm:text-lg"
          >
            <span className="intro-enter-shine" aria-hidden="true" />
            <span className="relative">Enter the Museum</span>
            <ArrowRight
              className="relative size-4 transition-transform duration-500 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="intro-progress absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
    </div>
  );
}
