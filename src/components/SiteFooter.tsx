import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, Phone, Clock, Send, Coffee } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-[oklch(0.18_0.02_40)] text-[oklch(0.97_0.01_80)]">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-warm-gradient text-white">
                <Coffee className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-xl">WESTERN COFFEE</p>
                <p className="text-[10px] uppercase tracking-[0.35em] opacity-70">Curing Works</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm opacity-70 leading-relaxed">
              Specialists in coffee roasting and curing — delivering rich aroma,
              quality beans and trusted service from Kallumotte, Karnataka to coffee
              lovers and businesses across India.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex max-w-sm items-center gap-2 border-b border-white/30 pb-2">
              <input
                type="email"
                required
                placeholder="Get fresh roasts in your inbox"
                className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-white/50"
              />
              <button type="submit" aria-label="Subscribe" className="text-white hover:text-warm-gradient hover:scale-110 transition-transform">
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-warm-gradient hover:border-transparent"
                aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="tel:+916360076758"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-warm-gradient hover:border-transparent"
                aria-label="Call">
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase font-semibold text-warm-gradient">Shop</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/" className="hover:text-accent">Roasted Beans</Link></li>
              <li><Link to="/" className="hover:text-accent">Green Beans</Link></li>
              <li><Link to="/" className="hover:text-accent">Ground Coffee</Link></li>
              <li><Link to="/" className="hover:text-accent">Wholesale</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase font-semibold text-warm-gradient">Visit</h4>
            <ul className="mt-4 space-y-3 text-sm opacity-80">
              <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> 6PMX+PG, Kallumotte, Karnataka 571218</li>
              <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0" /> Open 24 Hours</li>
              <li className="flex gap-2"> +91 63600 76758</li>
              <li className="flex gap-2"> +91 9482728553</li>
            </ul>
          </div>
        </div>

        <div className="divider mt-12" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs opacity-60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Western Coffee Curing Works. All rights reserved.</p>
          <p>Coffee Roastery · Kallumotte · Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
