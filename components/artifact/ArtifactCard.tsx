"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Eye } from "lucide-react";
import { getGallery } from "@/lib/galleries";
import { artifactPath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

interface ArtifactCardProps {
  artifact: Artifact;
  onQuickView?: (artifact: Artifact) => void;
  actionSlot?: ReactNode;
  priority?: boolean;
}

export default function ArtifactCard({
  artifact,
  onQuickView,
  actionSlot,
  priority = false,
}: ArtifactCardProps) {
  const gallery = getGallery(artifact.gallery);

  return (
    <article className="group hairline relative flex flex-col overflow-hidden rounded-lg bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_rgb(0_0_0/0.45)]">
      <div className="relative aspect-4/3 overflow-hidden bg-charcoal">
        <Image
          src={artifact.image.src}
          alt={artifact.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-charcoal/70 via-transparent to-transparent" />
        <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs tracking-wide text-ivory">
          {gallery.name}
        </span>
        {actionSlot ? (
          <div className="absolute right-3 top-3 z-10">{actionSlot}</div>
        ) : null}
        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(artifact)}
            aria-label={`Quick view of ${artifact.name}`}
            className="glass absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-ivory transition-all duration-300 hover:bg-ivory/15 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
          >
            <Eye className="size-4" aria-hidden="true" />
            Quick view
          </button>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">
          {artifact.category}
        </p>
        <h3 className="font-serif text-2xl leading-snug text-ivory">
          <Link
            href={artifactPath(artifact.id)}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {artifact.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {artifact.period} · {artifact.date}
        </p>
      </div>
    </article>
  );
}
