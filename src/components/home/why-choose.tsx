import {
  Award,
  BadgeCheck,
  Building2,
  Sparkles,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { whyChooseItems } from "@/lib/data/programs";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";

const iconMap = {
  Award,
  Wrench,
  BadgeCheck,
  TrendingUp,
  Building2,
  Sparkles,
} as const;

export function WhyChooseSection() {
  return (
    <section className="bg-brand-light px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Advantage"
          title="Why Choose MindTech"
          description="We combine expert instruction, practical experience, and career support to set you up for success."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item, i) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Award;
            return (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div className="rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-brand-primary/5 text-brand-primary">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-brand-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
