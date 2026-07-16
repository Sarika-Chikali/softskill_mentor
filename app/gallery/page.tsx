import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { unsplash } from "@/lib/images";

export const metadata: Metadata = {
  title: "Workshop Gallery",
  description:
    "A visual look inside Avina Manuel's soft skills workshops — corporate training, campus programs, leadership sessions, and team-building events.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from every room we've trained in"
        description="Corporate offices, college campuses, and everything in between — explore the energy of real workshops in session."
        image={unsplash("photo-1522202176988-66273c2fd55f", 1920, 75)}
      />
      <section className="section-spacing bg-background">
        <div className="container-brand">
          <GalleryExplorer />
        </div>
      </section>
    </>
  );
}
