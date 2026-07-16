import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { CTA } from "@/components/home/CTA";
import { buttonVariants } from "@/components/ui/button";
import { philosophyPillars, journey } from "@/data/philosophy";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbList, personSchema } from "@/lib/structured-data";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "About | Professional Soft Skills Mentor",
  description:
    "Learn about Avina Manuel's approach to soft skills training — practical, empathetic, and built around measurable behavioural change.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <JsonLd data={personSchema(serviceCategories)} />

      <PageHero
        eyebrow="About Avina"
        title="Helping people show up as their most capable selves"
        description="Avina Manuel is a soft skills mentor based in Visakhapatnam, India, with over 12 years of corporate experience. Through Upskill With Me, she empowers students, professionals, and organizations with practical skills in confidence, communication, leadership, and workplace readiness."
        image="/gallery/fluentgrid-corporate-jul24-9.jpg"
      />

      <section className="section-spacing bg-background">
        <div className="container-brand grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <Image
                src="/avina-story.jpg"
                alt="Avina Manuel, soft skills mentor and image consultant"
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="The Story So Far"
              title="From Corporate Compliance to Confidence Coaching"
              className="items-start text-left"
              titleClassName="text-2xl sm:text-3xl lg:text-4xl leading-snug"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80">
              <p>
                For twelve years, I worked in the corporate world, experiencing its fast pace, challenges, and opportunities firsthand. During that journey, I realized that technical expertise alone doesn&apos;t determine success. The professionals who truly grow are the ones who communicate with confidence, build meaningful relationships, adapt to change, and carry themselves with authenticity.
              </p>
              <p>
                That realization inspired me to begin a new chapter—one dedicated to helping others develop the skills that make lasting careers. Today, I work as a soft skills mentor with corporates, educational institutions, and individuals, helping them build confidence, strengthen communication, and develop the professional presence that classrooms often don&apos;t teach but workplaces consistently value.
              </p>
              <p>
                My journey has also been enriched through my association with the field of image consulting, which has deepened my understanding of personal branding, professional presence, and holistic development. Combined with my corporate experience and learning through globally recognized frameworks such as Dale Carnegie and the National Accreditation Board for Education and Training, these experiences shape the way I design every learning session.
              </p>
              <p>
                Whether I&apos;m coaching teachers on self-management, preparing students for workplace success, or guiding corporate teams through emotional intelligence, leadership, and communication, my mission remains the same: to create meaningful, practical, and lasting transformation—empowering people not just to appear confident, but to become confident from within.
              </p>
            </div>
            <Image
              src="/avina-signature-gold.png"
              alt="Avina Manuel signature"
              width={290}
              height={102}
              className="ml-auto mt-6 block h-14 w-auto opacity-90"
            />
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "mt-8")}>
              Work with Avina
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-muted/40">
        <div className="container-brand">
          <SectionHeading
            eyebrow="Philosophy"
            title="The principles behind every workshop"
            description="These aren't slogans — they shape how every single session is designed and delivered."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {philosophyPillars.map(({ icon: Icon, title, description }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_12px_45px_-8px_rgba(214,161,28,0.55)]">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-gold/15 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-teal group-hover:shadow-[0_0_20px_rgba(214,161,28,0.5)]">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-brand">
          <SectionHeading eyebrow="The Journey" title="Milestones along the way" />
          <div className="mx-auto mt-14 max-w-2xl">
            <ol className="relative space-y-10 border-l border-border pl-8">
              {journey.map((item, index) => (
                <Reveal key={item.year} delay={index * 0.08}>
                  <li className="relative">
                    <span className="absolute -left-[38px] flex size-6 items-center justify-center rounded-full border-2 border-gold bg-background">
                      <BadgeCheck className="size-3.5 text-gold" aria-hidden="true" />
                    </span>
                    <p className="font-heading text-sm font-bold text-gold">{item.year}</p>
                    <p className="mt-1 text-base text-foreground/80">{item.title}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
