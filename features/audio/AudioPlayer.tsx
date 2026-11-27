"use client";

import {
  Headphones,
  LoaderCircle,
  Pause,
  Play,
  Volume1,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { CSSProperties, SyntheticEvent } from "react";
import { useTrack } from "@/context/AudioContext";
import { PLAYBACK_RATES, formatTime } from "@/lib/audio";
import { cn } from "@/lib/utils";

interface AudioPlayerProps {
  artifactId: string;
  title: string;
  variant?: "full" | "compact";
  className?: string;
}

function rangeStyle(value: number, max: number) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return { "--fill": `${pct}%` } as CSSProperties;
}

function CompactPlayer({ artifactId, title, className }: Omit<AudioPlayerProps, "variant">) {
  const track = useTrack(artifactId);
  const stop = (event: SyntheticEvent) => event.stopPropagation();
  const label = track.playing ? "Pause narration" : "Listen to Story";

  if (track.failed) {
    return (
      <p
        className={cn(
          "flex items-center gap-[0.6em] rounded-sm border border-dotted border-[#8c5a2b]/60 px-[0.9em] py-[0.6em] text-[0.72em] uppercase tracking-[0.18em] text-[#8c5a2b]",
          className,
        )}
        role="status"
      >
        <Headphones className="size-[1.3em]" aria-hidden="true" />
        Narration unavailable
      </p>
    );
  }

  const Icon = track.loading ? LoaderCircle : track.playing ? Pause : track.active ? Play : Headphones;

  return (
    <div
      className={cn(
        "flex flex-col gap-[0.55em] rounded-sm border border-[#7a2e1b]/55 bg-[#2b1a0a]/[0.07] px-[0.9em] py-[0.7em]",
        className,
      )}
      onPointerDown={stop}
      onPointerUp={stop}
      onKeyDown={stop}
    >
      <div className="flex items-center gap-[0.8em]">
        <button
          type="button"
          onClick={track.toggle}
          aria-label={`${label}: ${title}`}
          aria-pressed={track.playing}
          className="inline-flex shrink-0 items-center gap-[0.6em] rounded-sm border border-[#7a2e1b] bg-[#7a2e1b] px-[1em] py-[0.55em] text-[0.72em] font-medium uppercase tracking-[0.2em] text-[#f2e6c4] transition-colors hover:bg-[#5a1f10]"
        >
          <Icon
            className={cn("size-[1.4em]", track.loading && "animate-spin")}
            aria-hidden="true"
          />
          {track.playing ? "Pause" : track.active ? "Resume" : "Listen to Story"}
        </button>
        <span className="ml-auto text-[0.72em] tabular-nums tracking-[0.08em] text-[#6b4a22]">
          {formatTime(track.current)} / {formatTime(track.duration)}
        </span>
      </div>
      {track.active ? (
        <div className="flex items-center gap-[0.8em]">
          <input
            type="range"
            className="audio-range audio-range-paper"
            min={0}
            max={track.duration || 0}
            step={0.1}
            value={Math.min(track.current, track.duration || 0)}
            disabled={!track.duration}
            onChange={(event) => track.seek(Number(event.target.value))}
            style={rangeStyle(track.current, track.duration)}
            aria-label="Narration progress"
            aria-valuetext={`${formatTime(track.current)} of ${formatTime(track.duration)}`}
          />
          <button
            type="button"
            onClick={() => {
              const index = PLAYBACK_RATES.indexOf(track.rate as (typeof PLAYBACK_RATES)[number]);
              track.setRate(PLAYBACK_RATES[(index + 1) % PLAYBACK_RATES.length]);
            }}
            aria-label={`Playback speed ${track.rate}x`}
            className="shrink-0 rounded-sm border border-[#7a2e1b]/60 px-[0.6em] py-[0.25em] text-[0.7em] font-medium tabular-nums text-[#7a2e1b] transition-colors hover:bg-[#7a2e1b] hover:text-[#f2e6c4]"
          >
            {track.rate}x
          </button>
        </div>
      ) : null}
    </div>
  );
}

function FullPlayer({ artifactId, title, className }: Omit<AudioPlayerProps, "variant">) {
  const track = useTrack(artifactId);
  const VolumeIcon = track.volume === 0 ? VolumeX : track.volume < 0.5 ? Volume1 : Volume2;
  const Icon = track.loading ? LoaderCircle : track.playing ? Pause : track.active ? Play : Headphones;
  const mainLabel = track.playing ? "Pause" : track.active ? "Resume" : "Listen to Story";

  return (
    <section
      aria-label={`Audio narration: ${title}`}
      className={cn(
        "relative overflow-hidden rounded-lg border border-gold/35 bg-[linear-gradient(145deg,#2c1d10_0%,#1b120a_60%,#140d07_100%)] p-5 shadow-[0_18px_44px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(201_162_75/0.18)] sm:p-6",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1.5 rounded-[14px] border border-gold/15"
      />
      <div className="relative flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/50 bg-gold/10 text-gold">
            <Headphones className="size-6" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">
              Audio storytelling
            </p>
            <p className="truncate font-serif text-xl leading-tight text-ivory sm:text-2xl">
              {title}
            </p>
          </div>
        </div>

        {track.failed ? (
          <p
            role="status"
            className="flex items-center gap-3 rounded-md border border-gold/20 bg-black/25 px-4 py-3 text-sm text-muted"
          >
            <VolumeX className="size-4 shrink-0 text-gold" aria-hidden="true" />
            The narration for this artifact is not available right now.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={track.toggle}
                aria-pressed={track.playing}
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md border border-transparent bg-gold px-6 text-sm font-medium tracking-wide text-charcoal transition-colors duration-200 hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Icon className={cn("size-5", track.loading && "animate-spin")} aria-hidden="true" />
                {mainLabel}
              </button>

              <div className="flex min-w-48 flex-1 items-center gap-3">
                <span className="w-10 text-right text-xs tabular-nums text-muted">
                  {formatTime(track.current)}
                </span>
                <input
                  type="range"
                  className="audio-range"
                  min={0}
                  max={track.duration || 0}
                  step={0.1}
                  value={Math.min(track.current, track.duration || 0)}
                  disabled={!track.active || !track.duration}
                  onChange={(event) => track.seek(Number(event.target.value))}
                  style={rangeStyle(track.current, track.duration)}
                  aria-label="Narration progress"
                  aria-valuetext={`${formatTime(track.current)} of ${formatTime(track.duration)}`}
                />
                <span className="w-10 text-xs tabular-nums text-muted">
                  {formatTime(track.duration)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-gold/15 pt-4">
              <div className="flex items-center gap-2" role="group" aria-label="Playback speed">
                {PLAYBACK_RATES.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => track.setRate(rate)}
                    aria-pressed={track.rate === rate}
                    className={cn(
                      "h-8 min-w-12 rounded-md border px-2.5 text-xs font-medium tabular-nums transition-colors",
                      track.rate === rate
                        ? "border-gold bg-gold/20 text-gold"
                        : "border-gold/25 text-muted hover:border-gold/60 hover:text-ivory",
                    )}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => track.setVolume(track.volume === 0 ? 1 : 0)}
                  aria-label={track.volume === 0 ? "Unmute" : "Mute"}
                  className="grid size-8 place-items-center rounded-md text-gold transition-colors hover:text-ivory"
                >
                  <VolumeIcon className="size-5" aria-hidden="true" />
                </button>
                <input
                  type="range"
                  className="audio-range w-24 sm:w-28"
                  min={0}
                  max={1}
                  step={0.01}
                  value={track.volume}
                  onChange={(event) => track.setVolume(Number(event.target.value))}
                  style={rangeStyle(track.volume, 1)}
                  aria-label="Volume"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default function AudioPlayer({ variant = "full", ...props }: AudioPlayerProps) {
  return variant === "compact" ? <CompactPlayer {...props} /> : <FullPlayer {...props} />;
}
