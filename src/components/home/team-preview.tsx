import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LinkedInIcon } from "@/components/shared/social-icons";
import { teamMembers } from "@/lib/data/team";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function TeamPreviewSection() {
  const featured = teamMembers.filter((m) => m.featured);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our People"
          title="Meet the Team"
          description="Dedicated professionals committed to your success in the technology industry."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featured.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.08}>
              <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="240px"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading font-semibold text-brand-text">
                    {member.name}
                  </h3>
                  <p className="text-sm text-brand-accent">{member.position}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {member.skills.slice(0, 2).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-brand-accent"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <LinkedInIcon className="size-3.5" /> LinkedIn
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/team">
            <Button variant="outline" size="lg">
              View Full Team
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
