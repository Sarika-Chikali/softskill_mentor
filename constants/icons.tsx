import {
  GraduationCap,
  MessageCircle,
  HeartHandshake,
  Handshake,
  Compass,
  Clock,
  Scale,
  Users,
  GitBranch,
  Briefcase,
  Sparkles,
  Leaf,
  PersonStanding,
  Target,
  Mic,
  ShieldCheck,
  UtensilsCrossed,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  GraduationCap,
  MessageCircle,
  HeartHandshake,
  Handshake,
  Compass,
  Clock,
  Scale,
  Users,
  GitBranch,
  Briefcase,
  Sparkles,
  Leaf,
  PersonStanding,
  Target,
  Mic,
  ShieldCheck,
  UtensilsCrossed,
};

interface DynamicIconProps extends LucideProps {
  name: string;
}

/**
 * Renders an icon looked up by data-driven name (service/stat catalogs).
 * Centralized here so the "component resolved via lookup" pattern only
 * needs to be reasoned about in one place.
 */
export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon {...props} />;
}
