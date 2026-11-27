"use client";

import Image from "next/image";
import { ScanLine } from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import { getGallery } from "@/lib/galleries";
import { arPath, artifactPath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

interface QuickViewModalProps {
  artifact: Artifact | null;
  onClose: () => void;
}

export default function QuickViewModal({ artifact, onClose }: QuickViewModalProps) {
  return (
    <Modal
      open={artifact !== null}
      onClose={onClose}
      title={artifact?.name}
      variant="glass"
    >
      {artifact ? (
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden rounded-md sm:w-64">
            <Image
              src={artifact.image.src}
              alt={artifact.image.alt}
              fill
              sizes="(min-width: 640px) 256px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              {getGallery(artifact.gallery).name} · {artifact.category}
            </p>
            <p className="text-sm text-ivory/70">
              {artifact.period} · {artifact.date} · {artifact.origin}
            </p>
            <p className="leading-relaxed text-ivory/90">{artifact.summary}</p>
            <div className="mt-auto flex flex-wrap gap-3">
              <Button href={artifactPath(artifact.id)} size="sm">
                Full details
              </Button>
              <Button href={arPath(artifact.id)} size="sm" variant="ghost">
                <ScanLine className="size-4" aria-hidden="true" />
                AR
              </Button>
              <FavoriteButton id={artifact.id} name={artifact.name} />
            </div>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
