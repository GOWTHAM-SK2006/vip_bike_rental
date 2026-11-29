import { ArrowRight, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { FEATURED_IMAGES } from '../data/bikes';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero({ onOpenBooking }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#071A14] via-[#092920] to-[#064E3B] text-white"
    >
      {/* Subtle architectural grid & soft spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(16,185,129,0.2),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="animate-gentle-glow pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#A3E635]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-9 pt-6 sm:px-6 sm:pb-14 sm:pt-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
        {/* Copy Column */}
        <div className="lg:col-span-6">
          {/* Location Indicator */}
          <div className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-[#A3E635] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635] animate-pulse" />
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
            <span>{BUSINESS_CONFIG.city} • Two-Wheeler Rentals</span>
          </div>

          <h1 className="animate-hero-2 font-display mt-4 text-[34px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            Your Ride.{' '}
            <span className="text-[#A3E635]">Your Freedom.</span>
          </h1>

          <p className="animate-hero-3 mt-2.5 text-base font-semibold text-emerald-100 sm:mt-3.5 sm:text-xl">
            {BUSINESS_CONFIG.subtitle}
          </p>

          <p className="animate-hero-3 mt-2 max-w-lg text-[13px] leading-relaxed text-slate-300 sm:text-base">
            Motorcycles and gearless scooters inspected at our own{' '}
            <span className="font-semibold text-white">{BUSINESS_CONFIG.garageName}</span>{' '}
            for city commutes, college travel, and rides around Coimbatore.
          </p>

          {/* CTAs - Side by side even on mobile? Compact clean stack on narrow phones, row on >=380px */}
          <div className="animate-hero-4 mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3.5">
            <a
              href="#bikes"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[#A3E635] px-5 py-3.5 text-sm font-bold text-[#071A14] shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#bef264] active:scale-[0.99] sm:rounded-full sm:px-7 sm:text-base"
            >
              <span>Explore Bikes</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:bg-white/15 active:scale-[0.99] sm:rounded-full sm:px-7 sm:text-base cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
              <span>Book on WhatsApp</span>
            </button>
          </div>

          {/* Crisp Compact Feature Strip */}
          <div className="animate-hero-4 mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 sm:mt-8 sm:flex sm:gap-7 sm:pt-5">
            <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 sm:bg-transparent sm:p-0 sm:text-sm">
              <Wrench className="h-4 w-4 shrink-0 text-[#A3E635]" />
              <span>Own Auto Garage</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 sm:bg-transparent sm:p-0 sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#10B981]" />
              <span>Daily / Weekly / Monthly</span>
            </div>
          </div>
        </div>

        {/* Clean Framed Hero Photo Column (No overlays covering the bike!) */}
        <div className="animate-hero-media mt-6 lg:col-span-6 lg:mt-0">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#04120E]/90 p-2 shadow-2xl">
            <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl sm:aspect-[4/3]">
              <img
                src={FEATURED_IMAGES.heroMain.src}
                alt={FEATURED_IMAGES.heroMain.alt}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                loading="eager"
              />
            </div>

            {/* Clean Footer Bar Under Image so Bike Stays 100% Unobstructed */}
            <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-3.5 py-2.5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3E635]">
                  Coimbatore Fleet
                </p>
                <p className="text-xs font-semibold text-white sm:text-sm">
                  Bikes &amp; Scooters Ready for Pickup
                </p>
              </div>
              <a
                href="#garage"
                className="shrink-0 rounded-full bg-[#10B981]/20 px-3 py-1.5 text-[11px] font-bold text-[#A3E635] ring-1 ring-[#10B981]/40 transition hover:bg-[#10B981] hover:text-white"
              >
                Garage Checked
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
