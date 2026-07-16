"use client";

import { useEffect, useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ServiceFilter } from "./ServiceFilter";
import { ServiceCard } from "./ServiceCard";
import { ServiceDetail } from "./ServiceDetail";
import { serviceCategories, services } from "@/data/services";
import { cn } from "@/lib/utils";
import type { ServiceCategory } from "@/types";

export function ServicesExplorer() {
  const [category, setCategory] = useState<ServiceCategory | "All">("All");
  const [openValue, setOpenValue] = useState<string[]>([]);
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const filtered = category === "All" ? services : services.filter((s) => s.category === category);

  useEffect(() => {
    function openFromHash() {
      const slug = window.location.hash.replace("#", "");
      if (!slug) return;
      const service = services.find((s) => s.slug === slug);
      if (!service) return;

      setCategory("All");
      setOpenValue([slug]);
      setHighlighted(slug);

      window.setTimeout(() => {
        document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);

      window.setTimeout(() => setHighlighted(null), 2400);
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <div>
      <ServiceFilter categories={serviceCategories} active={category} onChange={setCategory} />

      <Accordion
        value={openValue}
        onValueChange={(value) => setOpenValue(value as string[])}
        hiddenUntilFound
        className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((service) => {
          const isOpen = openValue.includes(service.slug);
          return (
            <AccordionItem
              key={service.slug}
              value={service.slug}
              id={service.slug}
              className={cn(
                "group not-last:border-b-0 scroll-mt-28 self-start overflow-hidden rounded-2xl border border-border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_12px_45px_-8px_rgba(214,161,28,0.55)]",
                isOpen && "sm:col-span-2 lg:col-span-3",
                highlighted === service.slug && "ring-2 ring-gold ring-offset-2 ring-offset-background"
              )}
            >
              <AccordionTrigger className="items-start p-0 hover:no-underline [&_[data-slot=accordion-trigger-icon]]:hidden">
                <ServiceCard service={service} expanded={isOpen} />
              </AccordionTrigger>
              <AccordionContent className="bg-card px-6 pb-6 pt-6 sm:px-7 sm:pb-7">
                <ServiceDetail service={service} />
              </AccordionContent>
            </AccordionItem>
          );
        })}

        {filtered.length === 0 && (
          <p className="py-16 text-center text-muted-foreground sm:col-span-2 lg:col-span-3">
            No programs found in this category yet.
          </p>
        )}
      </Accordion>
    </div>
  );
}
