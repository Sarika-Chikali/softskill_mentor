import Image from "next/image";
import { Star, Quote, MessageSquareHeart } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <section className="section-spacing bg-background">
        <div className="container-brand flex flex-col items-center gap-4 text-center">
          <MessageSquareHeart className="size-10 text-gold" aria-hidden="true" />
          <p className="max-w-md text-muted-foreground">
            Testimonials are on their way — check back soon to hear from the people
            we&apos;ve worked with.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-spacing bg-background">
      <div className="container-brand">
        <SectionHeading
          eyebrow="Trusted By"
          title="What participants are saying"
          description="Real feedback from students, teams, and leaders who've been through the programs."
        />

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, index) => (
            <Reveal key={t.id} delay={index * 0.06}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_12px_45px_-8px_rgba(214,161,28,0.55)]">
                <Quote className="size-9 rotate-180 text-gold" fill="none" strokeWidth={1.25} aria-hidden="true" />
                <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={
                        i < t.rating ? "size-4 fill-gold text-gold" : "size-4 text-border"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {t.image ? (
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
                      <Image src={t.image} alt={t.name} fill sizes="44px" className="object-cover" />
                    </div>
                  ) : (
                    <div
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-sm font-bold text-gold"
                      aria-hidden="true"
                    >
                      {t.name
                        .replace(/^Dr\.?\s+/i, "")
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.role}, {t.organization}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
