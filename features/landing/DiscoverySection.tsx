import Image from "next/image";
import Link from "next/link";
import { BookOpen, QrCode, ScanLine } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { artifactPath, ROUTES } from "@/lib/navigation";
import type { Artifact } from "@/types/artifact";

const steps = [
  {
    icon: ScanLine,
    title: "Open the AR guide",
    text: "Allow camera access on your phone. Nothing is recorded or uploaded.",
  },
  {
    icon: QrCode,
    title: "Scan an exhibit code",
    text: "Each exhibit carries a QR code. Point the camera and the artifact is recognised.",
  },
  {
    icon: BookOpen,
    title: "Read its story",
    text: "A panel floats over the camera with the history, then opens the full artifact page.",
  },
];

export default function DiscoverySection({ spotlight }: { spotlight: Artifact }) {
  const fact = spotlight.facts[1] ?? spotlight.facts[0];

  return (
    <section className="container-page grid items-center gap-14 py-24 lg:grid-cols-2">
      <div className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="How it works"
          title="History appears where you look"
          subtitle="No app to install. The AR guide runs in your phone's browser."
        />
        <ol className="flex flex-col gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-ivory">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div>
          <Button href={ROUTES.ar}>Start the AR guide</Button>
        </div>
      </div>

      <Link
        href={artifactPath(spotlight.id)}
        className="group hairline relative isolate flex min-h-120 flex-col justify-end overflow-hidden rounded-lg p-8"
      >
        <Image
          src={spotlight.image.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal via-charcoal/70 to-charcoal/10" />
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Did you know</p>
        <p className="mt-3 font-serif text-2xl leading-snug text-ivory sm:text-3xl">
          {fact}
        </p>
        <p className="mt-4 text-sm text-ivory/70">From {spotlight.name}</p>
      </Link>
    </section>
  );
}
