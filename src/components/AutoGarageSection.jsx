import { ShieldCheck, Wrench, ClipboardCheck, Headphones } from 'lucide-react';
import { FEATURED_IMAGES } from '../data/bikes';
import Reveal from './Reveal';

const GARAGE_HIGHLIGHTS = [
  {
    title: 'Regular Maintenance',
    description: 'Scheduled workshop servicing to keep engines, brakes, and tyres dependable.',
    icon: Wrench,
  },
  {
    title: 'Pre-Rental Inspection',
    description: 'Every two-wheeler undergoes a mechanical and safety check before handover.',
    icon: ClipboardCheck,
  },
  {
    title: 'Quick Maintenance Assistance',
    description: 'Direct access to our in-house technicians for prompt maintenance support.',
    icon: ShieldCheck,
  },
  {
    title: 'Dedicated Customer Support',
    description: 'Reach our Coimbatore team directly by phone or WhatsApp throughout your ride.',
    icon: Headphones,
  },
];

export default function AutoGarageSection({ onOpenBooking }) {
  return (
    <section
      id="garage"
      className="relative overflow-hidden bg-gradient-to-b from-[#071A14] via-[#06382B] to-[#064E3B] py-14 text-white sm:py-22"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full bg-[#10B981]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/35 bg-[#A3E635]/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                <ShieldCheck className="h-4 w-4" />
                <span>Own Auto Garage Support</span>
              </div>

              <h2 className="font-display mt-3.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your Ride, Our Responsibility.
              </h2>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-lg">
                Unlike ordinary rental services, VIP Bike Rentals has its own auto garage support.
                Our bikes receive regular maintenance and pre-rental inspections to help provide a
                safer and more reliable riding experience.
              </p>
            </Reveal>

            {/* 4 Highlight Cards */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GARAGE_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 65}>
                    <div className="h-full rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-[#A3E635]/40 hover:bg-white/10">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A3E635] text-[#071A14] shadow-xs">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-bold text-white sm:text-base">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-300">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Actual VIP Auto Garage Photo (Unobstructed) */}
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#04120E]/85 p-2 shadow-2xl">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <img
                    src={FEATURED_IMAGES.autoGarage.src}
                    alt={FEATURED_IMAGES.autoGarage.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-3.5 py-2.5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A3E635]">
                      VIP Auto Garage • Multi-Brand Service
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-white sm:text-sm">
                      In-House Servicing &amp; Pre-Rental Checkups
                    </p>
                  </div>
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-white">
                    <Wrench className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#A3E635] px-6 py-3.5 text-sm font-bold text-[#071A14] shadow-lg transition hover:bg-[#bef264] active:scale-[0.99] sm:w-auto sm:rounded-full cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Book a Garage-Inspected Ride</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
