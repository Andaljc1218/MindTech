"use client";

import { useState } from "react";
import Image from "next/image";
import {
  galleryItems,
  galleryCategories,
  type GalleryCategory,
} from "@/lib/data/gallery";
import { PageHeader } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">(
    "all"
  );

  const filtered =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHeader
        title="Gallery"
        description="Moments from workshops, graduations, training sessions, OJT placements, and events."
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
            {galleryCategories.map((cat) => (
              <FilterButton
                key={cat.id}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </FilterButton>
            ))}
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {filtered.map((item, i) => (
              <FadeIn key={item.id} delay={(i % 8) * 0.04}>
                <figure className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div
                    className={`relative ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <figcaption className="absolute bottom-0 p-4 text-sm font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {item.title}
                    </figcaption>
                  </div>
                </figure>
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
