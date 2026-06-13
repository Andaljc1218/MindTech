"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/section-heading";

const floatingCards = [
  {
    label: "Certified Programs",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80",
    alt: "Students collaborating in a classroom workshop",
  },
  {
    label: "Hands-on Labs",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    alt: "Student working on a programming project",
  },
  {
    label: "Industry OJT",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80",
    alt: "Team meeting at an industry partner office",
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-brand-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,_rgba(44,116,179,0.4)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,_rgba(20,66,114,0.5)_0%,_transparent_40%)]" />
      <motion.div
        className="absolute -right-32 -top-32 size-96 rounded-full bg-brand-accent/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 size-96 rounded-full bg-brand-secondary/30 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-20 sm:px-6 lg:flex-row lg:gap-16 lg:px-8 lg:py-28">
        <div className="flex-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-accent"
          >
            IT Training & Certification
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {siteConfig.tagline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 lg:max-w-none"
          >
            {siteConfig.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link href="/programs">
              <Button size="lg" className="w-full bg-brand-accent hover:bg-brand-accent/90 sm:w-auto">
                Explore Programs
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
              >
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="relative flex-1">
          <div className="relative mx-auto aspect-square max-w-md lg:max-w-none">
            {floatingCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="absolute"
                style={{
                  top: `${i * 18}%`,
                  left: `${i * 12}%`,
                  zIndex: 3 - i,
                }}
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <GlassCard className="w-44 overflow-hidden p-0 sm:w-52">
                    <div className="relative h-28 sm:h-32">
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        className="object-cover"
                        sizes="208px"
                      />
                    </div>
                    <p className="px-3 py-2 text-xs font-semibold text-white sm:text-sm">
                      {card.label}
                    </p>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
