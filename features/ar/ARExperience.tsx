"use client";

import { useCallback, useState } from "react";
import { List, VideoOff } from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import SectionHeading from "@/components/ui/SectionHeading";
import { useToast } from "@/context/ToastContext";
import CameraView from "@/features/ar/CameraView";
import { useCamera } from "@/features/ar/hooks/useCamera";
import { useQRScanner } from "@/features/ar/hooks/useQRScanner";
import InfoPanel from "@/features/ar/InfoPanel";
import ManualPicker from "@/features/ar/ManualPicker";
import PermissionCard from "@/features/ar/PermissionCard";
import { findArtifactByCode } from "@/features/ar/qr-match";
import ScanReticle from "@/features/ar/ScanReticle";
import type { Artifact } from "@/types/artifact";

interface ARExperienceProps {
  artifacts: Artifact[];
  initialArtifactId?: string;
}

export default function ARExperience({
  artifacts,
  initialArtifactId,
}: ARExperienceProps) {
  const camera = useCamera();
  const { toast } = useToast();
  const [selectedId, setSelectedId] = useState<string | null>(
    artifacts.some((artifact) => artifact.id === initialArtifactId)
      ? (initialArtifactId ?? null)
      : null,
  );
  const [pickerOpen, setPickerOpen] = useState(false);

  const selected = artifacts.find((artifact) => artifact.id === selectedId) ?? null;
  const active = camera.status === "active";

  const handleDetect = useCallback(
    (value: string) => {
      const match = findArtifactByCode(value, artifacts);
      if (match) {
        setSelectedId(match.id);
        return;
      }
      toast({
        title: "Code not recognised",
        description: "That QR code does not belong to a Heritage exhibit.",
        variant: "error",
      });
    },
    [artifacts, toast],
  );

  useQRScanner(camera.videoRef, handleDetect, active);

  const pickManually = (id: string) => {
    setSelectedId(id);
    setPickerOpen(false);
  };

  if (active) {
    return (
      <section
        aria-label="AR exhibit scanner"
        className="relative h-svh w-full overflow-hidden bg-black"
      >
        <CameraView videoRef={camera.videoRef} />
        {selected ? null : <ScanReticle />}

        <div className="absolute right-4 top-20 z-10 flex gap-2">
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="glass flex h-10 items-center gap-2 rounded-full px-4 text-sm text-ivory transition-colors hover:bg-ivory/15"
          >
            <List className="size-4" aria-hidden="true" />
            Choose manually
          </button>
          <button
            type="button"
            onClick={camera.stop}
            className="glass flex h-10 items-center gap-2 rounded-full px-4 text-sm text-ivory transition-colors hover:bg-ivory/15"
          >
            <VideoOff className="size-4" aria-hidden="true" />
            Stop camera
          </button>
        </div>

        {selected ? (
          <div className="absolute inset-x-4 bottom-6 z-10 flex justify-center">
            <InfoPanel artifact={selected} onClose={() => setSelectedId(null)} />
          </div>
        ) : null}

        <Modal
          open={pickerOpen}
          onClose={() => setPickerOpen(false)}
          title="Choose an exhibit"
          variant="glass"
        >
          <ManualPicker
            artifacts={artifacts}
            selectedId={selectedId}
            onSelect={pickManually}
          />
        </Modal>
      </section>
    );
  }

  return (
    <div className="container-page page-top flex flex-col gap-14 pb-12">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <SectionHeading
          as="h1"
          eyebrow="AR guide"
          title="Scan an exhibit, read its story"
          subtitle="Start the camera and point it at an exhibit QR code. A panel appears over the live view with the artifact's history. No camera? Choose an exhibit from the list instead."
        />
        <PermissionCard status={camera.status} onStart={camera.start} />
      </div>

      {selected ? (
        <section aria-label="Selected exhibit" className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl text-ivory">Selected exhibit</h2>
          <div className="relative isolate flex justify-center overflow-hidden rounded-lg border border-gold/20 bg-linear-to-br from-gold/10 via-surface to-charcoal p-6 sm:p-10">
            <InfoPanel artifact={selected} onClose={() => setSelectedId(null)} />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="manual-heading" className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 id="manual-heading" className="font-serif text-3xl text-ivory">
            Choose an exhibit manually
          </h2>
          <p className="text-muted">
            Pick any artifact to see the same information panel.
          </p>
        </div>
        <ManualPicker
          artifacts={artifacts}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </section>

      {camera.status === "idle" ? null : (
        <div>
          <Button variant="ghost" onClick={camera.stop}>
            Reset camera
          </Button>
        </div>
      )}
    </div>
  );
}
