import type { Metadata } from "next";
import { Target, Eye, History, Heart } from "lucide-react";
import { aboutContent } from "@/lib/data/about";
import { PageHeader } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { JsonLd, breadcrumbSchema } from "@/components/shared/json-ld";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `About Us | ${siteConfig.name}`,
  description:
    "Learn about MindTech's mission, vision, history, core values, and organizational structure.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "About", url: `${siteConfig.url}/about` },
        ])}
      />
      <PageHeader
        title="About MindTech"
        description="Building the next generation of technology professionals since 2010."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <FadeIn>
            <div className="rounded-2xl bg-brand-light p-8">
              <Target className="size-8 text-brand-accent" />
              <h2 className="mt-4 font-heading text-2xl font-bold">Mission</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {aboutContent.mission}
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-2xl bg-brand-light p-8">
              <Eye className="size-8 text-brand-accent" />
              <h2 className="mt-4 font-heading text-2xl font-bold">Vision</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {aboutContent.vision}
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-brand-light px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="flex items-start gap-4">
              <History className="size-8 shrink-0 text-brand-accent" />
              <div>
                <h2 className="font-heading text-2xl font-bold">Our History</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                  {aboutContent.history}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 font-heading text-2xl font-bold">Core Values</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.coreValues.map((value, i) => (
              <FadeIn key={value.title} delay={i * 0.08}>
                <div className="rounded-2xl border bg-white p-6 shadow-sm">
                  <Heart className="size-6 text-brand-accent" />
                  <h3 className="mt-3 font-heading font-semibold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-light px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 font-heading text-2xl font-bold">
            Organization Structure
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.organizationStructure.map((item, i) => (
              <FadeIn key={item.role} delay={i * 0.06}>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="font-semibold text-brand-text">{item.role}</p>
                  <p className="text-sm text-brand-accent">{item.department}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 font-heading text-2xl font-bold">
            Company Timeline
          </h2>
          <div className="relative space-y-8 before:absolute before:inset-y-0 before:left-[19px] before:w-0.5 before:bg-brand-accent/30 md:before:left-1/2">
            {aboutContent.timeline.map((event, i) => (
              <FadeIn key={event.year} delay={i * 0.08}>
                <div
                  className={`relative flex flex-col gap-4 md:flex-row md:items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-0 flex size-10 items-center justify-center rounded-full bg-brand-accent text-sm font-bold text-white md:left-1/2 md:-translate-x-1/2">
                    {event.year.slice(2)}
                  </div>
                  <div className="ml-14 rounded-2xl border bg-white p-6 shadow-sm md:ml-0 md:w-1/2">
                    <p className="text-sm font-semibold text-brand-accent">
                      {event.year}
                    </p>
                    <h3 className="mt-1 font-heading font-semibold">{event.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
