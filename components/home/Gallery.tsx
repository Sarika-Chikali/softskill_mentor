import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

// Hand-picked: shots where Avina is actively engaging a room, not posed group photos.
const SPOTLIGHT_IDS = [
  "fluentgrid-corporate-jul24-9",
  "dining-etiquette-avenue222-jun26-2",
  "goal-setting-vision-board-bml-jan26-1",
];

export function Gallery() {
  const featured = SPOTLIGHT_IDS.map((id) => galleryItems.find((item) => item.id === id)).filter(
    (item): item is (typeof galleryItems)[number] => Boolean(item)
  );

  return (
    <section className="section-spacing bg-muted/40">
      <div className="container-brand">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Inside the Room"
            title="Moments from real workshops"
            description="A look at the energy, engagement, and transformation happening in every session."
            className="items-start text-left"
          />
          <Link
            href="/gallery"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "shrink-0")}
          >
            View Full Gallery
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {featured.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <Link
                href="/gallery"
                className="group relative block aspect-square overflow-hidden rounded-xl border border-border transition-colors duration-300 hover:border-gold/40"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-teal/80 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-xs font-semibold text-cream">{item.eventName}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
