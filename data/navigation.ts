import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "About Avina", href: "/about" },
  { label: "Training Programs", href: "/services" },
  { label: "Workshop Gallery", href: "/gallery" },
  { label: "Book a Consultation", href: "/contact" },
];

export const footerPrograms: NavItem[] = [
  { label: "Corporate Readiness", href: "/services#campus-to-corporate" },
  { label: "Communication", href: "/services#communication" },
  { label: "Leadership", href: "/services#leadership" },
  { label: "Conflict Management", href: "/services#conflict-management" },
  { label: "Team Building", href: "/services#team-building" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
