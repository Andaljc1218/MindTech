import { stats } from "@/lib/data/stats";
import { AnimatedCounter, FadeIn } from "@/components/shared/motion";

export function StatsSection() {
  return (
    <section className="bg-brand-light px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 0.1}>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <p className="font-heading text-3xl font-bold text-brand-primary sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
