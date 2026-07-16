import Image from "next/image";
import { unsplash } from "@/lib/images";
import { Reveal } from "./Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
}

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[46vh] items-center overflow-hidden bg-teal pb-16 pt-36">
      <Image
        src={image ?? unsplash("photo-1571260899304-425eee4c7efc", 1920, 75)}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-teal via-teal/90 to-teal/60" aria-hidden="true" />

      <div className="container-brand relative z-10">
        <Reveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-gold-light">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-8 bg-current" aria-hidden="true" />
          </span>
          <h1 className="text-balance-pretty mt-4 max-w-2xl font-heading text-3xl font-extrabold leading-tight text-gold sm:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/70 sm:text-lg">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
