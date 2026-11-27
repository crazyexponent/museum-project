"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  id: string;
  name?: string;
  variant?: "icon" | "labeled";
  className?: string;
}

export default function FavoriteButton({
  id,
  name,
  variant = "icon",
  className,
}: FavoriteButtonProps) {
  const { isFavorite, toggle, ready } = useFavorites();
  const { toast } = useToast();
  const active = ready && isFavorite(id);

  const handleClick = () => {
    toggle(id);
    toast({
      title: active ? "Removed from favorites" : "Saved to favorites",
      description: name,
      variant: active ? "info" : "success",
    });
  };

  if (variant === "labeled") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-md border px-6 text-sm font-medium tracking-wide transition-colors duration-200",
          active
            ? "border-gold bg-gold/15 text-gold"
            : "border-gold/40 text-ivory hover:border-gold hover:bg-gold/10",
          className,
        )}
      >
        <Heart className={cn("size-4", active && "fill-current")} aria-hidden="true" />
        {active ? "Saved" : "Save to favorites"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={
        active
          ? `Remove ${name ?? "artifact"} from favorites`
          : `Save ${name ?? "artifact"} to favorites`
      }
      className={cn(
        "glass flex size-10 items-center justify-center rounded-full transition-colors hover:bg-ivory/15",
        active ? "text-gold" : "text-ivory",
        className,
      )}
    >
      <Heart className={cn("size-5", active && "fill-current")} aria-hidden="true" />
    </button>
  );
}
