import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle,
  Clock,
  Code2,
  Cpu,
  Globe,
  Monitor,
  Network,
} from "lucide-react";
import { programs } from "@/lib/data/programs";
import { PageHeader } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { JsonLd, breadcrumbSchema } from "@/components/shared/json-ld";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `Training Programs | ${siteConfig.name}`,
  description:
    "Explore MindTech IT training programs including web development, networking, hardware servicing, and internship opportunities.",
  path: "/programs",
});

const iconMap = {
  Monitor,
  Cpu,
  Code2,
  Network,
  Globe,
  Briefcase,
} as const;

export default function ProgramsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Programs", url: `${siteConfig.url}/programs` },
        ])}
      />
      <PageHeader
        title="Training Programs"
        description="Industry-aligned programs designed to equip you with the skills employers demand."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap] ?? Monitor;
            return (
              <FadeIn key={program.id} delay={i * 0.05}>
                <Card id={program.id} className="overflow-hidden border-0 shadow-md">
                  <CardHeader className="bg-brand-primary text-white">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-brand-accent/30">
                          <Icon className="size-6" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-white">
                            {program.title}
                          </CardTitle>
                          <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
                            <Clock className="size-4" />
                            {program.duration}
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-brand-accent text-white">
                        {program.certification}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="grid gap-8 p-6 md:grid-cols-2">
                    <div>
                      <p className="leading-relaxed text-muted-foreground">
                        {program.description}
                      </p>
                      <h4 className="mt-6 font-semibold text-brand-text">
                        Learning Outcomes
                      </h4>
                      <ul className="mt-3 space-y-2">
                        {program.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle className="mt-0.5 size-4 shrink-0 text-brand-accent" />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-brand-text">Requirements</h4>
                      <ul className="mt-3 space-y-2">
                        {program.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <CheckCircle className="mt-0.5 size-4 shrink-0 text-brand-secondary" />
                            {req}
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact" className="mt-8 inline-block">
                        <Button className="bg-brand-accent hover:bg-brand-accent/90">
                          Apply for This Program
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </>
  );
}
