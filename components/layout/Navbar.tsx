"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useScrolled } from "@/hooks/use-scrolled";
import { mainNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const scrolled = useScrolled();
  const pathname = usePathname();
  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-border bg-background/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-brand flex h-20 items-center justify-between">
        <Logo size={64} />

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-semibold tracking-wide transition-colors",
                  solid
                    ? "text-foreground/80 hover:text-primary"
                    : "text-cream/90 hover:text-gold-light",
                  active && (solid ? "text-primary" : "text-gold-light")
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-current" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className={cn(!solid && "[&_svg]:text-cream")}>
            <ThemeToggle />
          </div>
          <Link
            href="/contact"
            onClick={() => trackEvent("cta_click", { location: "navbar" })}
            className={cn(buttonVariants({ size: "default" }), "hidden md:inline-flex")}
          >
            Book a Consultation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <div className={cn(!solid && "[&_svg]:text-cream")}>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
