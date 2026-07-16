import { Skeleton } from "@/components/ui/skeleton";

const HEIGHTS = [280, 340, 220, 300, 260, 380, 240, 320];

export function GallerySkeleton() {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {HEIGHTS.map((h, i) => (
        <Skeleton
          key={i}
          className="mb-4 w-full break-inside-avoid rounded-xl"
          style={{ height: h }}
        />
      ))}
    </div>
  );
}
