"use client";

import type { ReactNode } from "react";
import { AudioProvider } from "@/context/AudioContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { ToastProvider } from "@/context/ToastContext";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <AudioProvider>{children}</AudioProvider>
      </FavoritesProvider>
    </ToastProvider>
  );
}
