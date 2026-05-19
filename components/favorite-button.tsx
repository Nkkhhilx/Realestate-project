"use client";

import { Heart } from "lucide-react";
import { useState, useTransition } from "react";
import { toggleFavoriteAction } from "@/app/actions";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  propertyId: string;
  initialFavorite: boolean;
}

export function FavoriteButton({ propertyId, initialFavorite }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [pending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      const result = await toggleFavoriteAction(propertyId);
      setIsFavorite(result);
    });
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border border-velora-border bg-velora-card/80 backdrop-blur-sm transition-all hover:scale-105 disabled:opacity-50",
        isFavorite && "border-velora-accent bg-velora-accent/10"
      )}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        size={18}
        className={cn(
          "transition-colors",
          isFavorite ? "fill-velora-accent text-velora-accent" : "text-velora-primary"
        )}
      />
    </button>
  );
}
