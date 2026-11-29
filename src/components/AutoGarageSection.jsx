import { ShieldCheck, Wrench, ClipboardCheck, Headphones } from 'lucide-react';
import { FEATURED_IMAGES } from '../data/bikes';

const GARAGE_HIGHLIGHTS = [
  {
    title: 'Regular Maintenance',
    description: 'Scheduled servicing at our own workshop to keep engines, brakes, and tyres road-ready.',
    icon: Wrench,
  },
  {
    title: 'Pre-Rental Inspection',
    description: 'Each two-wheeler goes through a visual and mechanical check before handover.',
    icon: ClipboardCheck,
  },
  {
    title: 'Quick Maintenance Assistance',
    description: 'Direct access to our in-house technicians for timely service checks when needed.',
    icon: ShieldCheck,
  },
  {
    title: 'Dedicated Customer Support',
    description: 'Reach our Coimbatore team directly by phone or WhatsApp throughout your rental.',
    icon: Headphones,
  },
];

export default function AutoGarageSection({ onOpenBooking }) {
  return (
    <section
      id="garage"
      className="relative overflow-hidden bg-gradient-to-br from-[#043629] via-[#064E3B] to-[#065F46] py-16 text-white sm:py-24"
    >
      {/* Decorative lime & emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-[#10B981]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-[#A3E635]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/40 bg-[#A3E635]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#A3E635]">
              <ShieldCheck className="h-4 w-4" />
              <span>Own Auto Garage Support</span>
            </div>

            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Your Ride, Our Responsibility.
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              Unlike ordinary rental services, VIP Bike Rentals has its own auto garage support.
              Our bikes receive regular maintenance and pre-rental inspections to help provide a
              safer and more reliable riding experience.
            </p>

            {/* 4 Highlight Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {GARAGE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition hover:border-[#A3E635]/50 hover:bg-white/15"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A3E635] text-[#064E3B] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-100/85 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Actual VIP Auto Garage Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-emerald-950/60 p-2.5 shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src={FEATURED_IMAGES.autoGarage.src}
                  alt={FEATURED_IMAGES.autoGarage.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#043629]/90 via-[#043629]/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/15 bg-[#043629]/85 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#A3E635]">
                        VIP Auto Garage • Multi-Brand Service
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        In-House Service &amp; Pre-Rental Checkups
                      </p>
                    </div>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-white">
                      <Wrench className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-6 py-3 text-sm font-bold text-[#064E3B] shadow-md transition hover:bg-[#bef264] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Book a Garage-Inspected Ride</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
