import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Clock, Coffee, Instagram } from "lucide-react";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: "Visit — Western Coffee Curing Works, Kallumotte, Karnataka" },
      { name: "description", content: "Visit Western Coffee Curing Works at 6PMX+PG, Kallumotte, Karnataka 571218. Open 24 hours. Tour the roastery." },
      { property: "og:title", content: "Visit Our Roastery — Western Coffee" },
      { property: "og:description", content: "Coffee roastery & curing works in Kallumotte, Karnataka." },
    ],
  }),
  component: StorePage,
});

function StorePage() {
  return (
    <div>
      <section className="relative overflow-hidden py-20 text-white md:py-28">
        <div className="absolute inset-0 bg-warm-gradient opacity-95" />
        <div className="container-px relative mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] font-semibold">Visit Us</p>
          <h1 className="mt-3 font-display text-6xl md:text-8xl">The Roastery</h1>
          <p className="mt-4 max-w-xl text-base text-white/85">
            Step into the curing works. Smell the roast. Take some home.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-5">
            <Card icon={MapPin} title="Address">
              6PMX+PG, Kallumotte,<br />Karnataka 571218
            </Card>
            <Card icon={Clock} title="Opening Hours">
              Open 24 Hours · Every day
            </Card>
            <Card icon={Coffee} title="Known For">
              Coffee roasting · Curing works · Premium beans · Wholesale supply
            </Card>
            <Card icon={Instagram} title="Follow">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-accent">@westerncoffeecuringworks</a>
            </Card>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="https://maps.google.com/?q=Western+Coffee+Curing+Works+Kallumotte+Karnataka+571218" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90">
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 aspect-[4/3] overflow-hidden rounded-3xl border border-border">
            <iframe title="Western Coffee Curing Works Map"
              src="https://www.google.com/maps?q=Kallumotte+Karnataka+571218&output=embed"
              loading="lazy" className="h-full w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Card({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-warm-gradient text-white">
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{title}</h3>
      </div>
      <div className="mt-3 text-sm text-muted-foreground">{children}</div>
    </div>
  );
}
