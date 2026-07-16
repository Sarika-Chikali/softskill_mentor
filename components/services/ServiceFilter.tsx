"use client";

import { cn } from "@/lib/utils";
import type { ServiceCategory } from "@/types";

interface ServiceFilterProps {
  categories: ServiceCategory[];
  active: ServiceCategory | "All";
  onChange: (category: ServiceCategory | "All") => void;
}

export function ServiceFilter({ categories, active, onChange }: ServiceFilterProps) {
  const options: (ServiceCategory | "All")[] = ["All", ...categories];

  return (
    <div
      role="tablist"
      aria-label="Filter programs by category"
      className="flex flex-wrap justify-center gap-2.5"
    >
      {options.map((option) => {
        const selected = option === active;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              selected
                ? "border-gold bg-gold text-teal"
                : "border-border bg-card text-foreground/70 hover:border-gold/50 hover:text-foreground"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
