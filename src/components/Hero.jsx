import { ArrowRight, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { FEATURED_IMAGES } from '../data/bikes';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero({ onOpenBooking }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#043629] via-[#064E3B] to-[#065F46] text-white"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#10B981]/25 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#A3E635]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="animate-fade-in-up lg:col-span-6">
          {/* Location Indicator */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#A3E635] backdrop-blur-sm sm:text-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>{BUSINESS_CONFIG.city} • Two-Wheeler Rentals</span>
          </div>

          <h1 className="font-display mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {BUSINESS_CONFIG.tagline}
          </h1>

          <p className="mt-4 max-w-xl text-lg font-medium text-emerald-100 sm:text-xl">
            {BUSINESS_CONFIG.subtitle}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-emerald-100/85 sm:text-base">
            Motorcycles and gearless scooters inspected at our own{' '}
            <span className="font-semibold text-white">{BUSINESS_CONFIG.garageName}</span>{' '}
            for everyday commutes, college rides, and weekend getaways around Coimbatore.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#bikes"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A3E635] px-6 py-3.5 text-sm font-bold text-[#064E3B] shadow-lg shadow-black/20 transition hover:bg-[#bef264] active:scale-[0.99] sm:text-base"
            >
              <span>Explore Bikes</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-[0.99] sm:text-base cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
              <span>Book on WhatsApp</span>
            </button>
          </div>

          {/* Factual Key Pillars (No fake stats) */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:flex sm:flex-wrap sm:gap-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-50 sm:text-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/25 text-[#A3E635]">
                <Wrench className="h-4 w-4" />
              </div>
              <span>Own Auto Garage Support</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-50 sm:text-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#10B981]/25 text-[#A3E635]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span>Daily / Weekly / Monthly</span>
            </div>
          </div>
        </div>

        {/* Right Hero Bike Visual */}
        <div className="mt-8 lg:col-span-6 lg:mt-0">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-emerald-950/40 p-2 shadow-2xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <img
                src={FEATURED_IMAGES.heroMain.src}
                alt={FEATURED_IMAGES.heroMain.alt}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#043629]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
                <div className="rounded-xl bg-[#043629]/85 px-3.5 py-2 backdrop-blur-md border border-white/15">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A3E635]">
                    Actual Fleet Photo
                  </p>
                  <p className="text-sm font-bold text-white">
                    Bikes &amp; Scooters Ready in Coimbatore
                  </p>
                </div>
                <a
                  href="#garage"
                  className="rounded-full bg-[#10B981] px-3 py-1.5 text-xs font-bold text-white shadow-md transition hover:bg-[#059669]"
                >
                  Garage Inspected
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
