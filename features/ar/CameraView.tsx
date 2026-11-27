import type { RefObject } from "react";

export default function CameraView({
  videoRef,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  return (
    <video
      ref={videoRef}
      playsInline
      muted
      autoPlay
      aria-label="Live camera view"
      className="absolute inset-0 size-full object-cover"
    />
  );
}
