"use client";

import { stats } from "@/data/stats";
import { DynamicIcon } from "@/constants/icons";
import { useCountUp } from "@/hooks/use-count-up";

function StatCard({ stat }: { stat: (typeof stats)[number] }) {
  const { ref, value } = useCountUp(stat.value);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-gold/15 text-gold-light">
        <DynamicIcon name={stat.icon} className="size-6" aria-hidden="true" />
      </span>
      <p className="font-heading text-4xl font-extrabold text-cream sm:text-5xl">
        {stat.prefix}
        {value.toLocaleString()}
        {stat.suffix}
      </p>
      <p className="text-sm font-medium uppercase tracking-wide text-cream/60">{stat.label}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-teal py-16 md:py-20">
      <div
        className="absolute left-1/2 top-1/2 h-64 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[100px]"
        aria-hidden="true"
      />
      <div className="container-brand relative z-10 grid grid-cols-2 gap-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>
    </section>
  );
}
