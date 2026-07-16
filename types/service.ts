export type ServiceCategory =
  | "Communication"
  | "Leadership"
  | "Emotional Intelligence"
  | "Conflict Management"
  | "Career Readiness"
  | "Productivity"
  | "Team Building"
  | "Personal Growth"
  | "Personal Branding";

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image?: string;
  icon: string;
  duration: string;
  mode: string;
  audience: string;
  learningOutcomes: string[];
  gallery: string[];
  faq: ServiceFaqItem[];
  relatedServices: string[];
  cta: string;
  featured?: boolean;
}
