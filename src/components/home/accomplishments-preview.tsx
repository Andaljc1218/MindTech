import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeAccomplishmentCards } from "@/lib/data/accomplishments";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { Button } from "@/components/ui/button";

export function AccomplishmentsPreviewSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Impact"
          title="Accomplishments"
          description="Celebrating milestones, partnerships, and the success of our students and community."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeAccomplishmentCards.map((card, i) => (
            <FadeIn
              key={card.title}
              delay={i * 0.08}
              className={i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}
            >
              <div className="group relative overflow-hidden rounded-2xl shadow-sm">
                <div
                  className={`relative ${i === 0 ? "aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[400px]" : "aspect-[4/3]"}`}
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/20 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-heading text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/accomplishments">
            <Button variant="outline" size="lg">
              View All Accomplishments
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
