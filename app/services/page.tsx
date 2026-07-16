import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbList, faqPageSchema, serviceListSchema } from "@/lib/structured-data";
import { services } from "@/data/services";



export const metadata: Metadata = {
  title: "Corporate Training Programs",
  description:
    "Explore 15 hands-on soft skills workshops covering communication, leadership, emotional intelligence, conflict management, and career readiness — led by Avina Manuel.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const allFaqs = services.flatMap((service) => service.faq);

  return (
    <>
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd data={serviceListSchema(services)} />
      <JsonLd data={faqPageSchema(allFaqs)} />

      <PageHero
        eyebrow="Training Programs"
        title="Workshops built for real workplace impact"
        description={`Explore 15+ signature workshops designed to develop confidence, communication, leadership, and workplace excellence. Need something beyond our catalog ? Avina also designs customized workshops tailored to your organization's unique goals and learning needs.`}
      />
      <section className="section-spacing bg-background">
        <div className="container-brand">
          <ServicesExplorer />
        </div>
      </section>
    </>
  );
}
