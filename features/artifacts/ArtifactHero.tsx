import Image from "next/image";
import { ArrowLeft, ScanLine } from "lucide-react";
import Button from "@/components/ui/Button";
import AudioPlayer from "@/features/audio/AudioPlayer";
import FavoriteButton from "@/features/favorites/FavoriteButton";
import { getGallery } from "@/lib/galleries";
import { arPath, explorePath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

export default function ArtifactHero({ artifact }: { artifact: Artifact }) {
  const gallery = getGallery(artifact.gallery);
  const details = [
    { label: "Period", value: artifact.period },
    { label: "Date", value: artifact.date },
    { label: "Origin", value: artifact.origin },
    { label: "Category", value: artifact.category },
  ];

  return (
    <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
      <figure className="flex flex-col gap-3">
        <div className="hairline relative aspect-4/3 overflow-hidden rounded-lg bg-surface shadow-[0_24px_60px_rgb(0_0_0/0.5)]">
          <Image
            src={artifact.image.src}
            alt={artifact.image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="text-xs text-muted">
          Image: {artifact.image.credit} ({artifact.image.license})
        </figcaption>
      </figure>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <a
            href={explorePath({ gallery: artifact.gallery })}
            className="inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-gold transition-colors hover:text-ivory"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            {gallery.name}
          </a>
          <h1 className="font-serif text-4xl font-medium leading-tight text-ivory sm:text-5xl">
            {artifact.name}
          </h1>
          <p className="text-lg leading-relaxed text-muted">{artifact.summary}</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-ivory/10 py-6">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-[0.2em] text-gold">
                {item.label}
              </dt>
              <dd className="mt-1 text-ivory">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          <Button href={arPath(artifact.id)}>
            <ScanLine className="size-4" aria-hidden="true" />
            Start AR Experience
          </Button>
          <FavoriteButton id={artifact.id} name={artifact.name} variant="labeled" />
        </div>

        <AudioPlayer artifactId={artifact.id} title={artifact.name} />
      </div>
    </section>
  );
}
