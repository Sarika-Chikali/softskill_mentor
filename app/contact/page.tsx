import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { faqs } from "@/data/faq";
import { siteConfig } from "@/constants/site";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbList, faqPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact | Book a Workshop",
  description:
    "Get in touch to book a soft skills workshop, corporate training program, or consultation with Avina Manuel.",
  alternates: { canonical: "/contact" },
};

const contactDetails = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Clock, label: "Response Time", value: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <JsonLd data={faqPageSchema(faqs)} />

      <PageHero
        eyebrow="Contact"
        title="Let's design your next workshop"
        description="From boardrooms to classrooms, Avina designs every session around who's in the room. Tell us about yours, and we'll reply within 1 business day with a tailored program recommendation."
      />

      <section className="section-spacing bg-background">
        <div className="container-brand grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="font-heading text-2xl font-bold text-foreground">Get in Touch</h2>
              <p className="mt-2 text-muted-foreground">
                Prefer to reach out directly? Use any of the channels below.
              </p>
              <ul className="mt-8 space-y-5">
                {contactDetails.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {label}
                      </p>
                      {href ? (
                        <a href={href} className="text-sm font-medium text-foreground hover:text-gold">
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-muted/40">
        <div className="container-brand">
          <SectionHeading eyebrow="FAQ" title="Common questions before you book" />
          <div className="mx-auto mt-12 grid max-w-3xl gap-4">
            {faqs.map((faq, index) => (
              <Reveal key={faq.id} delay={index * 0.05}>
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="font-semibold text-foreground">{faq.question}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
