"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import GlassPanel from "@/components/ui/GlassPanel";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import { getGallery } from "@/lib/galleries";
import { artifactPath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

interface InfoPanelProps {
  artifact: Artifact;
  onClose: () => void;
}

export default function InfoPanel({ artifact, onClose }: InfoPanelProps) {
  return (
    <GlassPanel className="relative flex w-full max-w-xl animate-fade-up flex-col gap-4 p-4 sm:flex-row sm:p-5">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close exhibit information"
        className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full bg-charcoal/60 text-ivory transition-colors hover:bg-charcoal"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-md sm:h-32 sm:w-32 sm:self-start">
        <Image
          src={artifact.image.src}
          alt={artifact.image.alt}
          fill
          sizes="(min-width: 640px) 128px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">
          {getGallery(artifact.gallery).name}
        </p>
        <h2 className="pr-8 font-serif text-2xl leading-tight text-ivory">
          {artifact.name}
        </h2>
        <p className="text-xs text-ivory/70">
          {artifact.period} · {artifact.date}
        </p>
        <p className="text-sm leading-relaxed text-ivory/90">{artifact.summary}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link
            href={artifactPath(artifact.id)}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-gold px-4 text-sm font-medium text-charcoal transition-colors hover:bg-ivory"
          >
            Full details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <FavoriteButton id={artifact.id} name={artifact.name} />
        </div>
      </div>
    </GlassPanel>
  );
}
