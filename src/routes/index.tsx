import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, ShieldCheck, Star, MapPin, Phone, Clock, Truck, Coffee, Flame, Package, Award, Leaf } from "lucide-react";
import hero from "@/assets/wcc-hero.jpg";
import lifestyle from "@/assets/hero.png";
import espresso from "@/assets/wcc-espresso.jpg";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import fav from "@/assets/favi.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Western Coffee Curing Works — Premium Coffee Roastery in Karnataka" },
      { name: "description", content: "Crafted from bean to perfection. Premium coffee roasting & curing works in Kallumotte, Karnataka. Roasted beans, blends & wholesale supply." },
      { name: "keywords", content: "Western Coffee Curing Works, Coffee Roastery Karnataka, Coffee Beans Karnataka, Roasted Coffee Supplier, Coffee Processing India" },
      { property: "og:title", content: "Western Coffee Curing Works — Karnataka" },
      { property: "og:description", content: "Bean to perfection. Premium coffee roasting & curing." },
      { property: "og:image", content: hero },
    ],
  }),
  component: HomePage,
});

const testimonials = [
  { name: "Manoj S.", text: "Excellent quality coffee — the aroma is just unmatched.", rating: 5 },
  { name: "Priya R.", text: "Trusted service and consistent roasts every single batch.", rating: 5 },
  { name: "Cafe Owner", text: "Great coffee curing works. Our cafe customers love the blend.", rating: 5 },
];

function HomePage() {
  const featured = products.slice(0, 8);
  const [tIdx, setTIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Premium intro loader */}
      {loading && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-background">
          <div className="text-center animate-fade-up">
            <Coffee className="mx-auto h-12 w-12 text-accent animate-pulse" />
            <div className="mt-5 font-display text-3xl md:text-4xl text-primary tracking-tight">
              WESTERN COFFEE
            </div>
            <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-muted-foreground">Curing Works</p>
            <div className="mx-auto mt-6 h-px w-40 overflow-hidden bg-border">
              <div className="h-full w-1/2 animate-marquee bg-warm-gradient" />
            </div>
          </div>
        </div>
      )}

      {/* HERO with parallax bean image */}
      <section className="relative isolate min-h-[92vh] overflow-hidden">
        <img src={hero} alt="Roasted coffee beans with warm steam" width={1600} height={1280}
          className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.14_0.01_40)]/90 via-[oklch(0.14_0.01_40)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="container-px relative z-10 mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 py-24">
          <div className="max-w-3xl text-[oklch(0.97_0.01_80)]">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] backdrop-blur animate-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" /> Coffee Roastery · Karnataka
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-8xl animate-fade-up">
              Crafted from <em className="italic text-warm-gradient">Bean</em><br />
              to <span className="italic">Perfection.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-white/85 md:text-lg animate-fade-up">
              Premium coffee roasting and curing works in Kallumotte —
              quality beans, rich aroma, and trusted service for coffee lovers
              and businesses across India.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/"
                className="group inline-flex items-center gap-2 rounded-full bg-warm-gradient px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white shadow-xl transition-transform hover:scale-105">
                Explore Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-white transition-colors hover:bg-white hover:text-primary">
                Contact Us
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-6 text-xs text-white/85">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
              </div>
              <span className="tracking-wider">5.0 · Trusted in Karnataka</span>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="border-y border-border bg-background">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {[
            { icon: Sparkles, title: "Premium Quality", text: "Hand-picked beans" },
            { icon: Flame, title: "Expert Roasting", text: "Small batch craft" },
            { icon: Truck, title: "Wholesale Ready", text: "Bulk supply available" },
            { icon: Clock, title: "Open 24 Hours", text: "Always at your service" },
          ].map((v) => (
            <div key={v.title} className="flex items-center gap-4 bg-background p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-warm-gradient text-white">
                <v.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">{v.title}</p>
                <p className="text-xs text-muted-foreground">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SNAPSHOT */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative">
            <img src={lifestyle} alt="Coffee roastery in Kallumotte" loading="lazy" width={1600} height={1200}
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-background p-5 shadow-2xl md:block">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Since</p>
              <p className="mt-1 font-display text-4xl text-warm-gradient">Years</p>
              <p className="text-xs text-muted-foreground">of curing craft</p>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">About Us</p>
            <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">A roastery built on aroma & trust.</h2>
            <div className="divider mt-6 w-32" />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              <span className="font-semibold text-primary">Western Coffee Curing Works</span> specializes
              in professional coffee roasting and curing processes — delivering rich aroma,
              quality beans, and trusted service for coffee lovers and businesses across the country.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every batch is handled with care, from green bean curing to small-batch roasting,
              so you taste the craft in every cup.
            </p>
            <Link to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90 transition">
              Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Our Services</p>
            <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">Bean to Brew, Done Right</h2>
            <div className="divider mx-auto mt-6 w-32" />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { icon: Flame, t: "Coffee Roasting", d: "Expert small-batch roasts tuned to bring out the best of every origin." },
              { icon: Leaf, t: "Coffee Bean Curing", d: "Professional curing to perfect moisture and flavour development." },
              { icon: Truck, t: "Bulk Supply", d: "Reliable wholesale supply for cafes, retailers and businesses." },
              { icon: ShieldCheck, t: "Quality Processing", d: "Strict quality controls at every stage of processing." },
              { icon: Package, t: "Fresh Packed Beans", d: "Sealed-fresh packaging that locks in aroma till your kitchen." },
              { icon: Award, t: "Wholesale Orders", d: "Custom quantities and blends for B2B partners." },
            ].map((x) => (
              <div key={x.t} className="group rounded-3xl border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:shadow-xl">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-warm-gradient text-white transition-transform group-hover:scale-110">
                  <x.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-primary">{x.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      {/* <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Range</p>
            <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">Shop by Category</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary hover:text-accent md:inline-flex">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.filter(c => c.name !== "All").map((c, i) => (
            <Link key={c.name} to="/shop"
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary transition-transform hover:-translate-y-1">
              {c.image && (
                <img src={c.image} alt={c.name} loading="lazy" width={800} height={600}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.02_40)]/85 via-[oklch(0.18_0.02_40)]/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] uppercase tracking-[0.3em] opacity-80">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-3xl md:text-4xl">{c.name}</h3>
                <p className="mt-1 text-xs opacity-80">{c.description}</p>
                <ArrowRight className="mt-3 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </div>
            </Link>
          ))}
        </div>
      </section> */}

      {/* FEATURED PRODUCTS */}
      {/* <section className="bg-secondary py-20 md:py-28">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Featured</p>
              <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">Fresh from the Roaster</h2>
            </div>
            <Link to="/" className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary hover:text-accent md:inline-flex">
              Shop All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section> */}

      {/* PARALLAX BANNER */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <img src={espresso} alt="Coffee roasting process" aria-hidden width={1600} height={900} loading="lazy"
          className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.18_0.02_40)]/90 via-[oklch(0.18_0.02_40)]/60 to-transparent" />
        <div className="container-px relative z-10 mx-auto max-w-7xl text-white">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-warm-gradient">Why Choose Us</span>
          <h2 className="mt-3 max-w-2xl font-display text-5xl leading-tight md:text-7xl">
            Premium beans, <em className="italic">expert hands.</em>
          </h2>
          <p className="mt-4 max-w-xl text-white/85">
            From sourcing to curing to roasting — every cup carries decades of craft.
            Trusted by cafes, retailers and home brewers alike.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">The WCC Promise</p>
          <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">Six reasons to brew with us</h2>
          <div className="divider mx-auto mt-6 w-32" />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            { icon: Sparkles, t: "Premium Quality Beans", d: "Hand-picked, carefully cured, consistently great." },
            { icon: Flame, t: "Expert Roasting", d: "Roasted in small batches by experienced hands." },
            { icon: Coffee, t: "Fresh Aroma", d: "Sealed-fresh packaging keeps every bean alive." },
            { icon: ShieldCheck, t: "Trusted Service", d: "5.0 star rated for reliability and quality." },
            { icon: Package, t: "Bulk Orders Available", d: "Wholesale supply for cafes and businesses." },
            { icon: Clock, t: "Open 24 Hours", d: "We're here whenever your brew needs us." },
          ].map((x) => (
            <div key={x.t} className="group rounded-3xl border border-border bg-background p-8 transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-warm-gradient text-white transition-transform group-hover:scale-110">
                <x.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-2xl text-primary">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[oklch(0.18_0.02_40)] py-20 text-[oklch(0.97_0.01_80)] md:py-28">
        <div className="container-px mx-auto max-w-4xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Reviews</p>
          <h2 className="mt-3 font-display text-5xl md:text-6xl">What Our Customers Say</h2>
          <div className="divider mx-auto mt-6 w-32" />
          <div className="relative mt-12 min-h-[220px]">
            {testimonials.map((tt, i) => (
              <figure key={i} className={`absolute inset-0 transition-opacity duration-700 ${tIdx === i ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <div className="flex justify-center gap-1">
                  {Array.from({ length: tt.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-accent text-accent" />)}
                </div>
                <blockquote className="mt-5 font-display text-3xl leading-snug md:text-4xl">"{tt.text}"</blockquote>
                <figcaption className="mt-5 text-[11px] uppercase tracking-[0.3em] text-warm-gradient font-semibold">— {tt.name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTIdx(i)} aria-label={`Review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${tIdx === i ? "w-8 bg-warm-gradient" : "w-1.5 bg-white/30"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* VISIT US */}
      <section className="container-px mx-auto max-w-7xl py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-warm-gradient font-semibold">Visit Us</p>
            <h2 className="mt-3 font-display text-5xl text-primary md:text-6xl">Stop by the roastery</h2>
            <div className="divider mt-6 w-32" />
            <p className="mt-6 max-w-md text-sm text-muted-foreground">
              Tour the curing works, see roasting up close, and pick up freshly
              packed beans. Open 24 hours.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3 text-primary"><MapPin className="h-5 w-5 text-accent" /> 6PMX+PG, Kallumotte, Karnataka 571218</li>
              <li className="flex gap-3 text-primary"><Clock className="h-5 w-5 text-accent" /> Open 24 Hours</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://maps.google.com/?q=Western+Coffee+Curing+Works+Kallumotte+Karnataka+571218" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90">
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
              <Link to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-warm-gradient px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-white hover:scale-105 transition-transform">
                <Phone className="h-4 w-4" /> Contact Us
              </Link>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border">
            <iframe title="Western Coffee Curing Works Map"
              src="https://www.google.com/maps?q=Kallumotte+Karnataka+571218&output=embed"
              loading="lazy" className="h-full w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
