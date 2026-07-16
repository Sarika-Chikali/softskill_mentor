"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { unsplash } from "@/lib/images";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-teal py-20 md:py-28">
      <Image
        src={unsplash("photo-1522202176988-66273c2fd55f", 1600, 80)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-teal via-teal/90 to-teal-light/50" />
      <div
        className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/25 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-brand relative z-10">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-balance-pretty font-heading text-3xl font-extrabold text-cream sm:text-4xl lg:text-5xl">
            Ready to build the skills that set you apart?
          </h2>
          <p className="max-w-lg text-base text-cream/70 sm:text-lg">
            Whether it&apos;s your first job, your next promotion, or your whole team —
            let&apos;s design a workshop that actually changes how people show up.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              onClick={() => trackEvent("cta_click", { location: "homepage_cta", label: "book_consultation" })}
              className={cn(buttonVariants({ size: "lg" }), "px-8 text-base")}
            >
              Book a Consultation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              onClick={() => trackEvent("cta_click", { location: "homepage_cta", label: "browse_programs" })}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-cream/25 bg-transparent px-8 text-base text-cream hover:bg-cream/10 hover:text-cream"
              )}
            >
              Browse All Programs
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
