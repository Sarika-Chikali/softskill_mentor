"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

// Distinct from the homepage Gallery section's spotlight photos — no repeats.
// Picked for clarity and lighting: sharp, well-lit shots only.
const HERO_SLIDES = [
  {
    src: "/gallery/silver-oaks-teacher-training-jun24-1.jpg",
    alt: "Avina Manuel with 100+ teachers at a Silver Oaks School training day",
  },
  {
    src: "/gallery/fluentgrid-corporate-jul24-7.jpg",
    alt: "Avina Manuel being felicitated after a FluentGrid corporate training session",
  },
  {
    src: "/gallery/fluentgrid-corporate-jul24-9.jpg",
    alt: "The full FluentGrid corporate training cohort together",
  },
  {
    src: "/gallery/fluentgrid-corporate-jan25-6.jpg",
    alt: "Avina Manuel interacting closely with participants at their tables",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-teal py-28 sm:py-32">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(214,161,28,0.22),transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-gold/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-brand relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
        {/* ── Left: wordmark, name, description, CTAs ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <div className="mx-auto inline-block text-center lg:mx-0">
            <h1 className="select-none font-display text-[clamp(3rem,8vw,5.5rem)] font-black uppercase leading-[0.9] tracking-wide text-gold">
              Upskill
            </h1>
            <p className="mt-1 select-none font-accent text-2xl text-cream/85 sm:text-3xl">
              with me
            </p>
          </div>

          <p className="mt-1 select-none font-display text-[clamp(1.75rem,5vw,3rem)] font-black uppercase leading-[0.95] tracking-wide text-cream">
            Avina Manuel
          </p>

          <p className="mx-auto mt-6 max-w-md text-balance-pretty text-base leading-relaxed text-cream/75 sm:text-lg lg:mx-0">
            Upskill With Me is Avina Manuel&apos;s soft skills practice — helping students,
            professionals, and organizations build confidence, sharpen communication, and lead
            with presence.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Link
              href="/services"
              onClick={() => trackEvent("cta_click", { location: "hero", label: "explore_programs" })}
              className={cn(buttonVariants({ size: "lg" }), "px-8 text-base")}
            >
              Explore Programs
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/gallery"
              onClick={() => trackEvent("cta_click", { location: "hero", label: "see_it_in_action" })}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-cream/25 bg-transparent px-8 text-base text-cream hover:bg-cream/10 hover:text-cream"
              )}
            >
              <Play className="size-4" aria-hidden="true" />
              See it in Action
            </Link>
          </div>
        </motion.div>

        {/* ── Right: framed photo carousel ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-3xl justify-center lg:mx-0 lg:max-w-none"
        >
          {/* Decorative glow blobs behind the frame */}
          <div
            className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gold/20 blur-[60px]"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-gold/10 blur-[70px]"
            aria-hidden="true"
          />

          {/* Frame */}
          <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-gold/25 bg-gradient-to-br from-teal-light/40 to-teal/60 p-3 shadow-2xl shadow-black/30 ring-1 ring-cream/10 sm:h-[480px] lg:h-[520px]">
            <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-teal">
              <AnimatePresence mode="sync">
                <motion.div
                  key={HERO_SLIDES[active].src}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={HERO_SLIDES[active].src}
                    alt={HERO_SLIDES[active].alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, 90vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-teal/50 via-transparent to-transparent" />
            </div>

            {/* Slide indicators */}
            <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2">
              {HERO_SLIDES.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === active ? "w-6 bg-gold" : "w-1.5 bg-cream/40 hover:bg-cream/60"
                  )}
                />
              ))}
            </div>

            {/* Corner accent */}
            <span
              className="absolute right-5 top-5 z-20 flex size-3 rounded-full bg-gold shadow-[0_0_14px_rgba(214,161,28,0.8)]"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
