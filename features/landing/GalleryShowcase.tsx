import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GALLERY_LIST } from "@/lib/galleries";
import { explorePath } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

export default function GalleryShowcase({ artifacts }: { artifacts: Artifact[] }) {
  return (
    <section className="border-y border-gold/15 bg-surface py-24">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading
          eyebrow="The collection"
          title="Four galleries, one museum"
          subtitle="Choose a gallery to browse its artifacts."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_LIST.map((gallery) => {
            const inGallery = artifacts.filter(
              (artifact) => artifact.gallery === gallery.id,
            );
            const cover = inGallery[0];
            return (
              <Link
                key={gallery.id}
                href={explorePath({ gallery: gallery.id })}
                className="group relative isolate flex aspect-3/4 flex-col justify-end overflow-hidden rounded-lg border border-gold/20 p-6 transition-colors hover:border-gold/60"
              >
                {cover ? (
                  <Image
                    src={cover.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal via-charcoal/60 to-transparent" />
                <p className="text-xs uppercase tracking-[0.25em] text-gold">
                  {inGallery.length} {inGallery.length === 1 ? "artifact" : "artifacts"}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-ivory">
                  {gallery.name}
                </h3>
                <p className="mt-2 text-sm text-ivory/70">{gallery.tagline}</p>
                <ArrowUpRight
                  className="absolute right-5 top-5 size-5 text-ivory/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
