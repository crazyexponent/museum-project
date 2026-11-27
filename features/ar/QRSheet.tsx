"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Printer } from "lucide-react";
import QRCode from "qrcode";
import Button from "@/components/ui/Button";
import { getGallery } from "@/lib/galleries";
import type { Artifact } from "@/types/artifact";

export default function QRSheet({ artifacts }: { artifacts: Artifact[] }) {
  const [codes, setCodes] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      artifacts.map(async (artifact) => {
        const url = await QRCode.toDataURL(artifact.id, {
          width: 320,
          margin: 2,
          errorCorrectionLevel: "M",
        });
        return [artifact.id, url] as const;
      }),
    ).then((entries) => {
      if (!cancelled) setCodes(Object.fromEntries(entries));
    });
    return () => {
      cancelled = true;
    };
  }, [artifacts]);

  return (
    <div className="flex flex-col gap-8">
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-4xl text-ivory">QR sheet</h1>
          <p className="mt-1 max-w-xl text-muted">
            Print this page and place each code next to its exhibit. Each code contains
            only the artifact id.
          </p>
        </div>
        <Button onClick={() => window.print()}>
          <Printer className="size-4" aria-hidden="true" />
          Print sheet
        </Button>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 print:grid-cols-3 print:gap-3">
        {artifacts.map((artifact) => (
          <li
            key={artifact.id}
            className="flex break-inside-avoid flex-col items-center gap-2 rounded-lg bg-white p-4 text-center text-black"
          >
            {codes[artifact.id] ? (
              <Image
                src={codes[artifact.id]}
                alt={`QR code for ${artifact.name}`}
                width={200}
                height={200}
                unoptimized
                className="size-48"
              />
            ) : (
              <div className="skeleton size-48 rounded-md" aria-hidden="true" />
            )}
            <p className="font-serif text-lg leading-tight">{artifact.name}</p>
            <p className="text-xs text-neutral-600">
              {getGallery(artifact.gallery).name} · {artifact.id}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
