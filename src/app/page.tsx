import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero";
import { StatsSection } from "@/components/home/stats";
import { ProgramsBentoSection } from "@/components/home/programs-bento";
import { WhyChooseSection } from "@/components/home/why-choose";
import { AccomplishmentsPreviewSection } from "@/components/home/accomplishments-preview";
import { TestimonialsSection } from "@/components/home/testimonials";
import { TeamPreviewSection } from "@/components/home/team-preview";
import { CtaSection } from "@/components/home/cta-section";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = defaultMetadata;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ProgramsBentoSection />
      <WhyChooseSection />
      <AccomplishmentsPreviewSection />
      <TestimonialsSection />
      <TeamPreviewSection />
      <CtaSection />
    </>
  );
}
