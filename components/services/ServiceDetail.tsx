import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getRelatedServices } from "@/data/services";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

interface ServiceDetailProps {
  service: Service;
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  const related = getRelatedServices(service);

  return (
    <div className="grid gap-10 pt-2 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <p className="text-base leading-relaxed text-foreground/80">{service.fullDescription}</p>

        <h4 className="mt-8 font-heading text-sm font-bold uppercase tracking-wide text-gold">
          Key Learning Outcomes
        </h4>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {service.learningOutcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-2.5 text-sm text-foreground/80">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {outcome}
            </li>
          ))}
        </ul>

        {service.gallery.length > 0 && (
          <>
            <h4 className="mt-8 font-heading text-sm font-bold uppercase tracking-wide text-gold">
              From the Workshop
            </h4>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {service.gallery.map((src, i) => (
                <div key={src + i} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={src}
                    alt={`${service.title} workshop photo ${i + 1}`}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {service.faq.length > 0 && (
          <>
            <h4 className="mt-8 font-heading text-sm font-bold uppercase tracking-wide text-gold">
              Frequently Asked Questions
            </h4>
            <dl className="mt-4 space-y-4">
              {service.faq.map((item) => (
                <div key={item.question} className="rounded-lg border border-border bg-muted/40 p-4">
                  <dt className="text-sm font-semibold text-foreground">{item.question}</dt>
                  <dd className="mt-1.5 text-sm text-muted-foreground">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </div>

      <aside className="flex flex-col gap-6">
        <div className="rounded-2xl border border-gold/30 bg-gold/5 p-6">
          <p className="text-sm leading-relaxed text-foreground/80">{service.cta}</p>
          <Link
            href={`/contact?program=${encodeURIComponent(service.title)}`}
            className={cn(buttonVariants({ size: "lg" }), "mt-5 w-full")}
          >
            Book This Program
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {related.length > 0 && (
          <div>
            <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-muted-foreground">
              Related Programs
            </h4>
            <ul className="mt-3 space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <a
                    href={`#${r.slug}`}
                    className="flex items-center justify-between rounded-lg border border-border px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:border-gold hover:text-foreground"
                  >
                    {r.title}
                    <ArrowRight className="size-4 text-gold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
