import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { DynamicIcon } from "@/constants/icons";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  expanded: boolean;
}

export function ServiceCard({ service, expanded }: ServiceCardProps) {
  return (
    <div className="relative flex h-64 w-full flex-col justify-end p-6 text-left">
      {service.image ? (
        <>
          <Image
            src={service.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 400px, 90vw"
            className="object-cover object-top opacity-45 brightness-110 saturate-125 transition-all duration-500 group-hover/accordion-trigger:scale-105 group-hover/accordion-trigger:opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-teal/95 via-teal/55 to-transparent" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-teal via-teal to-teal-light" />
      )}

      <span
        className="absolute right-4 top-4 z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream backdrop-blur-sm transition-transform duration-300"
        style={{ transform: expanded ? "rotate(180deg)" : undefined }}
        aria-hidden="true"
      >
        <ChevronDown className="size-4" />
      </span>

      {service.featured && (
        <span className="absolute left-6 top-4 z-10 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-teal">
          Featured
        </span>
      )}

      <div className="relative z-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-gold/20 text-gold-light">
          <DynamicIcon name={service.icon} className="size-5" aria-hidden="true" />
        </span>
        <span className="mt-3 block text-[11px] font-semibold uppercase tracking-wide text-gold-light">
          {service.category}
        </span>
        <h3 className="mt-1 font-heading text-lg font-bold text-cream">{service.title}</h3>
        <p className="mt-1 text-xs font-medium italic text-gold">{service.tagline}</p>

        {!expanded && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/70">
            {service.shortDescription}
          </p>
        )}
      </div>
    </div>
  );
}
