import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import lifestyle from "@/assets/wcc-lifestyle.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Western Coffee Curing Works, Karnataka" },
      { name: "description", content: "Western Coffee Curing Works specializes in professional coffee roasting & curing — quality beans, rich aroma, trusted service in Karnataka." },
      { property: "og:title", content: "About — Western Coffee Curing Works" },
      { property: "og:description", content: "Premium coffee roastery & curing works in Kallumotte, Karnataka." },
      { property: "og:image", content: lifestyle },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-warm-gradient opacity-95" />
        <div className="absolute -top-32 -left-20 h-96 w-96 rounded-full bg-white/20 blur-3xl animate-blob" />
        <div className="container-px relative mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold">About Us</p>
          <h1 className="mt-3 max-w-3xl font-display text-6xl leading-[1] md:text-8xl">
            Roasting <em className="italic">tradition.</em><br />
            Curing <span className="underline decoration-2 underline-offset-8">craft.</span>
          </h1>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <img src={lifestyle} alt="Western Coffee roastery interior" loading="lazy" width={1600} height={1200}
            className="aspect-[4/5] w-full rounded-3xl object-cover" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Our Story</p>
            <h2 className="mt-3 font-display text-4xl text-primary md:text-6xl">From bean to perfection.</h2>
            <div className="divider mt-6 w-32" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Western Coffee Curing Works specializes in professional coffee
              roasting and curing processes, delivering rich aroma, quality
              beans, and trusted service for coffee lovers and businesses.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our small-batch roasting honours the unique character of every
              origin. From green bean curing and moisture management to expert
              roast profiling — we treat coffee like it deserves to be treated.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-px mx-auto max-w-7xl">
          <div className="grid gap-px overflow-hidden rounded-3xl bg-border md:grid-cols-3">
            {[
              ["5.0 ★", "Customer Rating"],
              ["24/7", "Always Open"],
              ["Bulk", "Wholesale Supply"],
            ].map(([k, v]) => (
              <div key={k} className="bg-background p-10 text-center">
                <div className="font-display text-6xl text-warm-gradient md:text-7xl">{k}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-20 text-center">
        <h2 className="font-display text-5xl text-primary md:text-6xl">Brew with the best</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
          Whether you're a home brewer or a cafe owner — we have the right roast for you.
        </p>
        <Link to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-warm-gradient px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white hover:scale-105 transition-transform">
          Browse Coffee <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
