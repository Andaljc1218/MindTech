"use client";

import { useState } from "react";
import Image from "next/image";
import {
  accomplishments,
  accomplishmentCategories,
  type AccomplishmentCategory,
} from "@/lib/data/accomplishments";
import { PageHeader } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export default function AccomplishmentsPage() {
  const [activeCategory, setActiveCategory] = useState<
    AccomplishmentCategory | "all"
  >("all");

  const filtered =
    activeCategory === "all"
      ? accomplishments
      : accomplishments.filter((a) => a.category === activeCategory);

  return (
    <>
      <PageHeader
        title="Accomplishments"
        description="Celebrating our milestones, events, partnerships, and community impact."
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap gap-2">
            <FilterButton
              active={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
            >
              All
            </FilterButton>
            {accomplishmentCategories.map((cat) => (
              <FilterButton
                key={cat.id}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </FilterButton>
            ))}
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filtered.map((item, i) => (
              <FadeIn key={item.id} delay={(i % 6) * 0.05}>
                <article className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-brand-accent">
                        {item.date}
                      </span>
                      <span className="rounded-full bg-brand-light px-2 py-0.5 text-xs capitalize text-muted-foreground">
                        {item.category.replace("-", " ")}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading font-semibold text-brand-text">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FilterButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-brand-primary text-white"
          : "bg-brand-light text-muted-foreground hover:bg-brand-primary/10"
      )}
    >
      {children}
    </button>
  );
}
