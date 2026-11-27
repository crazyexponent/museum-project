"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import jsQR from "jsqr";

const SCAN_DELAY_MS = 120;
const ABSENCE_RESET_MS = 1500;
const FULL_FRAME_WIDTH = 1280;
const SMALL_FRAME_WIDTH = 480;
const CROP_RATIO = 0.6;
const CROP_MIN_WIDTH = 720;
const CONTRAST_LOW_PERCENTILE = 0.02;
const CONTRAST_HIGH_PERCENTILE = 0.98;
const CONTRAST_MIN_SPREAD = 24;

interface Region {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  outWidth: number;
  enhance: boolean;
}

function buildRegions(videoWidth: number, videoHeight: number): Region[] {
  const fullWidth = Math.min(videoWidth, FULL_FRAME_WIDTH);
  const cropWidth = Math.round(videoWidth * CROP_RATIO);
  const cropHeight = Math.round(videoHeight * CROP_RATIO);
  const smallWidth = Math.min(videoWidth, SMALL_FRAME_WIDTH);

  return [
    {
      sx: 0,
      sy: 0,
      sw: videoWidth,
      sh: videoHeight,
      outWidth: fullWidth,
      enhance: false,
    },
    {
      sx: Math.round((videoWidth - cropWidth) / 2),
      sy: Math.round((videoHeight - cropHeight) / 2),
      sw: cropWidth,
      sh: cropHeight,
      outWidth: Math.min(FULL_FRAME_WIDTH, Math.max(cropWidth, CROP_MIN_WIDTH)),
      enhance: false,
    },
    {
      sx: 0,
      sy: 0,
      sw: videoWidth,
      sh: videoHeight,
      outWidth: smallWidth,
      enhance: true,
    },
  ];
}

function stretchContrast(data: Uint8ClampedArray) {
  const histogram = new Uint32Array(256);
  const pixels = data.length / 4;

  for (let i = 0; i < data.length; i += 4) {
    const luma = Math.round((data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114) / 1000);
    histogram[luma] += 1;
  }

  const lowTarget = pixels * CONTRAST_LOW_PERCENTILE;
  const highTarget = pixels * CONTRAST_HIGH_PERCENTILE;
  let low = 0;
  let high = 255;
  let sum = 0;

  for (let value = 0; value < 256; value += 1) {
    sum += histogram[value];
    if (sum >= lowTarget) {
      low = value;
      break;
    }
  }

  sum = 0;
  for (let value = 0; value < 256; value += 1) {
    sum += histogram[value];
    if (sum >= highTarget) {
      high = value;
      break;
    }
  }

  if (high - low < CONTRAST_MIN_SPREAD) return;

  const scale = 255 / (high - low);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = (data[i] - low) * scale;
    data[i + 1] = (data[i + 1] - low) * scale;
    data[i + 2] = (data[i + 2] - low) * scale;
  }
}

export function useQRScanner(
  videoRef: RefObject<HTMLVideoElement | null>,
  onDetect: (value: string) => void,
  enabled: boolean,
) {
  const onDetectRef = useRef(onDetect);

  useEffect(() => {
    onDetectRef.current = onDetect;
  }, [onDetect]);

  useEffect(() => {
    if (!enabled) return;

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return;

    let stopped = false;
    let timer = 0;
    let lastValue = "";
    let lastSeen = 0;

    const scanRegion = (video: HTMLVideoElement, region: Region): string => {
      const outHeight = Math.max(1, Math.round((region.sh * region.outWidth) / region.sw));
      if (canvas.width !== region.outWidth) canvas.width = region.outWidth;
      if (canvas.height !== outHeight) canvas.height = outHeight;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(
        video,
        region.sx,
        region.sy,
        region.sw,
        region.sh,
        0,
        0,
        region.outWidth,
        outHeight,
      );

      const frame = context.getImageData(0, 0, region.outWidth, outHeight);
      if (region.enhance) stretchContrast(frame.data);

      const code = jsQR(frame.data, frame.width, frame.height, {
        inversionAttempts: "attemptBoth",
      });
      return code?.data.trim() ?? "";
    };

    const tick = () => {
      if (stopped) return;

      const video = videoRef.current;
      let value = "";

      if (
        video &&
        !document.hidden &&
        video.readyState >= 2 &&
        video.videoWidth > 0 &&
        video.videoHeight > 0
      ) {
        if (video.paused) void video.play().catch(() => undefined);

        for (const region of buildRegions(video.videoWidth, video.videoHeight)) {
          value = scanRegion(video, region);
          if (value) break;
        }
      }

      if (value) {
        const now = Date.now();
        const repeat = value === lastValue && now - lastSeen < ABSENCE_RESET_MS;
        lastValue = value;
        lastSeen = now;
        if (!repeat) onDetectRef.current(value);
      }

      timer = window.setTimeout(tick, SCAN_DELAY_MS);
    };

    timer = window.setTimeout(tick, SCAN_DELAY_MS);

    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [enabled, videoRef]);
}
