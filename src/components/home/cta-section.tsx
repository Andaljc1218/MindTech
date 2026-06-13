import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/motion";

export function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-primary px-8 py-16 text-center shadow-xl sm:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(44,116,179,0.3)_0%,_transparent_70%)]" />
          <div className="relative">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
              Ready to start your technology journey?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Join over 1,000 students who have transformed their careers through
              MindTech training programs.
            </p>
            <Link href="/contact" className="mt-8 inline-block">
              <Button
                size="lg"
                className="bg-brand-accent hover:bg-brand-accent/90"
              >
                Apply Now
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
