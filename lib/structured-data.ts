import { siteConfig } from "@/constants/site";
import type { Service } from "@/types";

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceListSchema(services: Service[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.shortDescription,
        url: `${siteConfig.url}/services#${service.slug}`,
        provider: {
          "@type": "Person",
          name: siteConfig.mentor,
        },
        areaServed: "IN",
        serviceType: service.category,
      },
    })),
  };
}

export function organizationSchema(knowsAbout: string[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    founder: {
      "@type": "Person",
      name: siteConfig.mentor,
      jobTitle: "Soft Skills Mentor & Corporate Trainer",
    },
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressCountry: siteConfig.country,
    },
    areaServed: "IN",
    knowsAbout,
    sameAs: Object.values(siteConfig.social),
  };
}

export function personSchema(knowsAbout: string[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.mentor,
    jobTitle: "Soft Skills Mentor & Corporate Trainer",
    url: `${siteConfig.url}/about`,
    description: siteConfig.description,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    knowsAbout,
    sameAs: Object.values(siteConfig.social),
  };
}
