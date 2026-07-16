import type { LucideIcon } from "lucide-react";
import { Briefcase, Sparkles, Users, Award } from "lucide-react";

export interface PhilosophyPillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const philosophyPillars: PhilosophyPillar[] = [
  {
    icon: Briefcase,
    title: "Corporate-Tested, Not Textbook-Taught",
    description:
      "Every framework Avina teaches was lived first — inside real compliance meetings, real client escalations, real boardrooms at HSBC.",
  },
  {
    icon: Sparkles,
    title: "Image Is Strategy, Not Vanity",
    description:
      "How you're perceived shapes the opportunities you get. Avina's image management training treats presence as a professional skill, not a superficial one.",
  },
  {
    icon: Users,
    title: "One Trainer, Every Age",
    description:
      "From 10-year-olds learning table etiquette to HR leaders navigating compliance culture, the same care and rigor applies to every session.",
  },
  {
    icon: Award,
    title: "Always Certifying, Always Learning",
    description:
      "Currently pursuing SQA certification alongside her NABET and Dale Carnegie credentials — Avina holds herself to the same growth standard she teaches.",
  },
];

export const journey = [
  {
    year: "2004–2016",
    title: "12 years at HSBC as Assistant Manager, Financial Crime & Compliance",
  },
  { year: "2021", title: "Certified in Service Excellence by Dale Carnegie" },
  {
    year: "2023",
    title:
      "Delivered \"Image Management for Greater Success\" with IMPA, and led a Goal Setting workshop for teens at Book Magic Library",
  },
  {
    year: "2024",
    title:
      "NABET-accredited; addressed 100 teachers at Silver Oaks International School on self-management, and trained Fluentgrid Ltd's women's cohort on Image Management",
  },
  {
    year: "2025",
    title: "Delivered an Emotional Intelligence session for Fluentgrid Ltd's women's cohort",
  },
  {
    year: "2026",
    title:
      "Led a Goal Setting workshop for students aged 10–16, and facilitated \"Charming at the Table,\" a 7-course fine dining etiquette workshop for children",
  },
];
