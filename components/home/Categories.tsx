import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { services, serviceCategories } from "@/data/services";
import { DynamicIcon } from "@/constants/icons";

export function Categories() {
  const categoryTiles = serviceCategories
    .filter((category) => category !== "Conflict Management")
    .map((category) => {
      const categoryServices = services.filter((s) => s.category === category);
      const representative = categoryServices.find((s) => s.image) ?? categoryServices[0];
      return { category, service: representative };
    });

  // Duplicated for a seamless, continuous scroll loop.
  const loopTiles = [...categoryTiles, ...categoryTiles];

  return (
    <section className="section-spacing bg-muted/40">
      <div className="container-brand">
        <SectionHeading
          eyebrow="Training Programs"
          title="Skills that translate into real workplace impact"
          description="From first impressions to executive leadership, every program is built around one goal — visible, lasting behavioural change."
        />
      </div>

      <Reveal className="mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused]">
          {loopTiles.map(({ category, service }, index) => (
            <Link
              key={`${category}-${index}`}
              href={`/services#${service.slug}`}
              aria-hidden={index >= categoryTiles.length}
              tabIndex={index >= categoryTiles.length ? -1 : undefined}
              className="group relative flex h-72 w-72 shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_12px_45px_-8px_rgba(214,161,28,0.55)] sm:w-80"
            >
              {service.image ? (
                <>
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover opacity-45 brightness-110 saturate-125 transition-all duration-500 group-hover:scale-105 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal/95 via-teal/55 to-transparent" />
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-teal via-teal to-teal-light" />
              )}
              <div className="relative z-10">
                <span className="flex size-11 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                  <DynamicIcon name={service.icon} className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-cream">{category}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-cream/70">
                  {service.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-light opacity-0 transition-opacity group-hover:opacity-100">
                  Explore program
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
