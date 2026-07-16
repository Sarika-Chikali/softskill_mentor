"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { footerQuickLinks, footerPrograms } from "@/data/navigation";
import { siteConfig } from "@/constants/site";
import { InstagramIcon } from "@/components/icons/social";
import { Logo } from "./Logo";

const socialLinks = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
];

const companyBlurb =
  "Upskill With Me is more than a training platform—it's a partner in personal and professional growth. We empower students, professionals, educational institutions, and organizations through practical, customized, and experience-driven learning that builds confidence, strengthens communication, develops leadership, and prepares individuals to thrive in an ever-evolving world. Every workshop is designed to inspire meaningful transformation, create lasting impact, and unlock the potential within every learner.";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.includes("@")) return;
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubscribed(true);
      setEmail("");
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="border-t border-border bg-teal text-cream">
      <div className="container-brand grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:py-20 py-16">
        <div className="flex flex-col gap-5">
          <Logo shape="square" size={220} />
          <p className="max-w-sm text-sm leading-relaxed text-cream/70">{companyBlurb}</p>
          <div className="mt-2 flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Programs</h3>
          <ul className="mt-4 space-y-3">
            {footerPrograms.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-cream/75 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3">
            {footerQuickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-cream/75 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Stay in the loop
          </h3>
          <p className="mt-4 text-sm text-cream/70">
            Workshop announcements, seats, and soft-skills insights — no spam.
          </p>
          <form onSubmit={handleSubscribe} className="mt-4 flex gap-2" noValidate>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <Input
              id="footer-email"
              type="email"
              required
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-cream/20 bg-cream/5 text-cream placeholder:text-cream/40 focus-visible:ring-gold"
            />
            <Button type="submit" size="icon" aria-label="Subscribe" disabled={submitting}>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs text-gold" role="status">
              You&apos;re subscribed — thank you!
            </p>
          )}
          {error && (
            <p className="mt-2 text-xs text-destructive" role="alert">
              Something went wrong. Please try again.
            </p>
          )}

          <ul className="mt-6 space-y-2 text-sm text-cream/70">
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
              {siteConfig.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-brand flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Privacy-first &amp; built with care.</p>
        </div>
      </div>
    </footer>
  );
}
