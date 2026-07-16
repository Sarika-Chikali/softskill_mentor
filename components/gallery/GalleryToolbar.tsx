"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { GalleryCategory } from "@/types";

interface GalleryToolbarProps {
  categories: GalleryCategory[];
  active: GalleryCategory | "All";
  onCategoryChange: (category: GalleryCategory | "All") => void;
  query: string;
  onQueryChange: (query: string) => void;
  resultCount: number;
}

export function GalleryToolbar({
  categories,
  active,
  onCategoryChange,
  query,
  onQueryChange,
  resultCount,
}: GalleryToolbarProps) {
  const options: (GalleryCategory | "All")[] = ["All", ...categories];

  return (
    <div className="flex flex-col gap-6">
      <div className="relative mx-auto w-full max-w-md">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          placeholder="Search by event, location, or tag…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-10"
          aria-label="Search gallery"
        />
      </div>

      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap justify-center gap-2.5"
      >
        {options.map((option) => {
          const selected = option === active;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onCategoryChange(option)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                selected
                  ? "border-gold bg-gold text-teal"
                  : "border-border bg-card text-foreground/70 hover:border-gold/50 hover:text-foreground"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {resultCount} {resultCount === 1 ? "photo" : "photos"}
      </p>
    </div>
  );
}
