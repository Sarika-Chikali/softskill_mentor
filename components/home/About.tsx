import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

const credentials = [
  "12 years in corporate compliance & financial crime at HSBC",
  "National Accreditation Board for Education & Training , 2024",
  "Service Excellence Certified by Dale Carnegie, 2021",
  "Currently pursuing SQA (Scottish Qualifications Authority) certification",
];

export function About() {
  return (
    <section className="section-spacing bg-background">
      <div className="container-brand grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl ring-1 ring-gold/15">
            <Image
              src="/avina-about.jpg"
              alt="Avina Manuel, soft skills mentor and image consultant"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden max-w-[220px] rounded-xl border border-gold/20 bg-card p-5 shadow-xl glow-gold-sm sm:block">
            <p className="font-heading text-3xl font-extrabold text-gold">12 yrs</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Corporate experience, now channelled into every session
            </p>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About the Mentor"
            title="Meet Avina Manuel — The Mind Behind Upskill With Me"
            description="Avina Manuel is a soft skills mentor, corporate trainer, and certified image consultant with over 12 years of corporate experience. Passionate about empowering individuals to unlock their true potential, she helps students, professionals, and organizations build confidence, strengthen communication, and develop leadership skills through practical, real-world learning experiences."
            className="items-start text-left"
          />

          <ul className="mt-8 space-y-3">
            {credentials.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-foreground/80 sm:text-base">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <Link href="/about" className={cn(buttonVariants({ size: "lg" }), "mt-10")}>
            More About Avina
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
