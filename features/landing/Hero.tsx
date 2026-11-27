import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ScanLine } from "lucide-react";
import Button from "@/components/ui/Button";
import HeroBook from "@/features/landing/HeroBook";
import { artifactPath, ROUTES } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

interface HeroProps {
  artifact: Artifact;
  artifactCount: number;
  galleryCount: number;
}

export default function Hero({ artifact, artifactCount, galleryCount }: HeroProps) {
  const stats = [
    { value: artifactCount, label: "Artifacts" },
    { value: galleryCount, label: "Galleries" },
    { value: "QR", label: "Powered AR guide" },
  ];

  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden">
      <Image
        src="/images/hero/hero.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal via-charcoal/55 to-charcoal/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgb(201_162_75/0.18),transparent_60%)]" />

      <div className="container-page flex flex-col gap-10 pb-16 pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="flex max-w-3xl animate-fade-up flex-col gap-6">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
              AR-based interactive museum guide
            </p>
            <h1 className="font-serif text-5xl font-medium leading-[1.05] text-ivory sm:text-7xl">
              Step inside history
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ivory/80">
              Point your phone at an exhibit and its story appears over the camera. Explore
              four galleries spanning the Nile, the Indus, medieval India and Sikh heritage.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={ROUTES.explore} size="lg">
                Explore the museum
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href={ROUTES.ar} size="lg" variant="glass">
                <ScanLine className="size-4" aria-hidden="true" />
                Try the AR guide
              </Button>
            </div>
          </div>
          <HeroBook />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-ivory/15 pt-6">
          <dl className="flex gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-serif text-3xl text-ivory">{stat.value}</dd>
                <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
          <Link
            href={artifactPath(artifact.id)}
            className="glass flex items-center gap-3 rounded-full px-4 py-2 text-sm text-ivory transition-colors hover:bg-ivory/15"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-gold">Featured</span>
            {artifact.name}
          </Link>
        </div>
      </div>
    </section>
  );
}
