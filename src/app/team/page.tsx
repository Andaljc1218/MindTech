import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkedInIcon } from "@/components/shared/social-icons";
import { teamMembers } from "@/lib/data/team";
import { PageHeader } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { JsonLd, breadcrumbSchema } from "@/components/shared/json-ld";
import { Badge } from "@/components/ui/badge";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `Our Team | ${siteConfig.name}`,
  description:
    "Meet the MindTech team of instructors, coordinators, and technical staff dedicated to your success.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Team", url: `${siteConfig.url}/team` },
        ])}
      />
      <PageHeader
        title="Our Team"
        description="Passionate educators and professionals guiding the next generation of IT talent."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.08}>
              <article className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h2 className="font-heading text-xl font-semibold text-brand-text">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-brand-accent">
                    {member.position}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-accent hover:underline"
                  >
                    <LinkedInIcon className="size-4" />
                    Connect on LinkedIn
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
