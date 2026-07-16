import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { GalleryItem } from "@/types";

interface GalleryGridProps {
  items: GalleryItem[];
  onOpen: (index: number) => void;
}

export function GalleryGrid({ items, onOpen }: GalleryGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <ImageOff className="size-10 text-muted-foreground" aria-hidden="true" />
        <div>
          <p className="font-heading text-lg font-semibold text-foreground">
            No photos match this search
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different category or search term.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpen(index)}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-muted text-left"
          aria-label={`Open photo: ${item.title}`}
        >
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority={index < 8}
            sizes="(min-width: 1280px) 24vw, (min-width: 640px) 33vw, 92vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-teal/85 via-teal/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
              {item.category}
            </span>
            <p className="mt-0.5 text-sm font-semibold text-cream">{item.eventName}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
