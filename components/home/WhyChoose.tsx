import { Rocket, Target, Users, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const reasons = [
  {
    icon: Rocket,
    title: "Build Future-Ready Skills",
    description:
      "Develop confidence, communication, leadership, and workplace skills that prepare individuals to succeed in academics, careers, and life.",
  },
  {
    icon: Target,
    title: "Training That Fits Your Needs",
    description:
      "Every workshop is tailored to your audience, goals, and challenges—ensuring practical learning with measurable results.",
  },
  {
    icon: Users,
    title: "Interactive & Practical Learning",
    description:
      "Through activities, role plays, and real-world scenarios, participants learn skills they can apply with confidence.",
  },
  {
    icon: Sparkles,
    title: "Led by Avina Manuel",
    description:
      "Learn from a mentor with 12+ years of corporate experience, passionate about transforming people through meaningful learning.",
  },
];

export function WhyChoose() {
  return (
    <section className="section-spacing bg-background">
      <div className="container-brand">
        <SectionHeading
          eyebrow="Why We Choose"
          title="Why Choose UPSKILL with me?"
          description="Customized learning experiences that empower confidence, strengthen leadership, and create lasting impact."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }, index) => (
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
  );
}
