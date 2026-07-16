"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { GalleryToolbar } from "./GalleryToolbar";
import { GalleryGrid } from "./GalleryGrid";
import { GallerySkeleton } from "./GallerySkeleton";
import { Lightbox } from "./Lightbox";
import { galleryCategories, galleryItems, searchGallery } from "@/data/gallery";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { trackEvent } from "@/lib/analytics";
import type { GalleryCategory } from "@/types";

// High enough to cover the full catalog in one go — avoids the perceived
// "buffering" of scroll-triggered batch loads for a set this size.
const PAGE_SIZE = 200;

export function GalleryExplorer() {
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<GalleryCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  const filtered = useMemo(() => {
    const byCategory =
      category === "All" ? galleryItems : galleryItems.filter((item) => item.category === category);
    return searchGallery(byCategory, query);
  }, [category, query]);

  // Reset pagination when the filter changes — adjusted during render (React's
  // recommended pattern) instead of a useEffect, to avoid an extra render pass.
  const filterKey = `${category}|${query}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setVisibleCount(PAGE_SIZE);
  }

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const loadMore = useCallback(() => {
    setVisibleCount((count) => Math.min(count + PAGE_SIZE, filtered.length));
  }, [filtered.length]);

  const sentinelRef = useInfiniteScroll(loadMore, hasMore);

  return (
    <div>
      <GalleryToolbar
        categories={galleryCategories}
        active={category}
        onCategoryChange={setCategory}
        query={query}
        onQueryChange={setQuery}
        resultCount={filtered.length}
      />

      <div className="mt-10">
        {loading ? (
          <GallerySkeleton />
        ) : (
          <GalleryGrid
            items={visibleItems}
            onOpen={(index) => {
              setLightboxIndex(index);
              trackEvent("gallery_lightbox_open", { category: visibleItems[index]?.category });
            }}
          />
        )}
      </div>

      {hasMore && !loading && (
        <div ref={sentinelRef} className="flex justify-center py-10" aria-hidden="true">
          <Loader2 className="size-6 animate-spin text-gold" />
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          items={visibleItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
