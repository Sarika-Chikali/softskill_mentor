import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Categories } from "@/components/home/Categories";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Stats } from "@/components/home/Stats";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Soft Skills Mentor | Corporate Trainer",
  description:
    "Avina Manuel is a professional soft skills mentor and corporate trainer. Explore communication, leadership, and emotional intelligence workshops for students and teams.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Categories />
      <WhyChoose />
      <Stats />
      <Gallery />
      <Testimonials />
      <CTA />
    </>
  );
}
