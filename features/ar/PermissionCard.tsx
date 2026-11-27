import { Camera, CameraOff, LoaderCircle, ShieldAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import type { CameraStatus } from "@/features/ar/hooks/useCamera";

interface PermissionCardProps {
  status: CameraStatus;
  onStart: () => void;
}

const failureMessages: Partial<Record<CameraStatus, { title: string; text: string }>> = {
  denied: {
    title: "Camera access was blocked",
    text: "Allow camera access for this site in your browser settings, then try again. You can also choose an exhibit manually below.",
  },
  "no-camera": {
    title: "No camera found",
    text: "This device has no usable camera. Choose an exhibit manually below to read its story.",
  },
  unsupported: {
    title: "Camera is not available here",
    text: "Camera access needs a modern browser and a secure (HTTPS) connection. Choose an exhibit manually below instead.",
  },
  error: {
    title: "The camera could not start",
    text: "Another app may be using it. Close other apps and try again, or choose an exhibit manually below.",
  },
};

export default function PermissionCard({ status, onStart }: PermissionCardProps) {
  const failure = failureMessages[status];

  if (status === "requesting") {
    return (
      <div
        className="hairline flex flex-col items-center gap-4 rounded-lg bg-surface p-8 text-center"
        role="status"
      >
        <LoaderCircle className="size-8 animate-spin text-gold" aria-hidden="true" />
        <p className="text-ivory">Waiting for camera permission</p>
        <p className="text-sm text-muted">Choose Allow in the browser prompt.</p>
      </div>
    );
  }

  if (failure) {
    const Icon = status === "denied" ? ShieldAlert : CameraOff;
    return (
      <div
        className="hairline flex flex-col items-center gap-4 rounded-lg bg-surface p-8 text-center"
        role="alert"
      >
        <Icon className="size-8 text-danger" aria-hidden="true" />
        <h2 className="font-serif text-2xl text-ivory">{failure.title}</h2>
        <p className="text-sm leading-relaxed text-muted">{failure.text}</p>
        {status !== "unsupported" && status !== "no-camera" ? (
          <Button onClick={onStart}>Try again</Button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="hairline flex flex-col items-center gap-4 rounded-lg bg-surface p-8 text-center">
      <span className="flex size-14 items-center justify-center rounded-full border border-gold/40 text-gold">
        <Camera className="size-6" aria-hidden="true" />
      </span>
      <h2 className="font-serif text-2xl text-ivory">Allow camera access</h2>
      <p className="text-sm leading-relaxed text-muted">
        The camera is used only to read exhibit QR codes on your device. Nothing is
        recorded or uploaded.
      </p>
      <Button onClick={onStart} size="lg">
        Start camera
      </Button>
    </div>
  );
}
