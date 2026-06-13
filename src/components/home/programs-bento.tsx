import Link from "next/link";
import {
  Briefcase,
  Code2,
  Cpu,
  Globe,
  Monitor,
  Network,
  ArrowRight,
} from "lucide-react";
import { programs } from "@/lib/data/programs";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const iconMap = {
  Monitor,
  Cpu,
  Code2,
  Network,
  Globe,
  Briefcase,
} as const;

export function ProgramsBentoSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Offer"
          title="Programs Offered"
          description="Industry-aligned training programs designed to launch your IT career."
        />

        <div className="grid auto-rows-[minmax(160px,auto)] grid-cols-1 gap-4 md:grid-cols-4">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap] ?? Monitor;
            return (
              <FadeIn
                key={program.id}
                delay={i * 0.05}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1",
                  program.bentoClass,
                  program.featured && "bg-brand-primary text-white border-brand-primary"
                )}
              >
                <div
                  className={cn(
                    "mb-4 flex size-12 items-center justify-center rounded-xl",
                    program.featured
                      ? "bg-brand-accent/30"
                      : "bg-brand-light text-brand-primary"
                  )}
                >
                  <Icon className="size-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{program.title}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    program.featured ? "text-white/70" : "text-muted-foreground"
                  )}
                >
                  {program.description.slice(0, 100)}...
                </p>
                <Link
                  href={`/programs#${program.id}`}
                  className={cn(
                    "mt-4 inline-flex items-center gap-1 text-sm font-medium",
                    program.featured
                      ? "text-brand-accent"
                      : "text-brand-accent group-hover:gap-2 transition-all"
                  )}
                >
                  Learn more <ArrowRight className="size-3.5" />
                </Link>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/programs">
            <Button size="lg" variant="outline">
              View All Programs
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
