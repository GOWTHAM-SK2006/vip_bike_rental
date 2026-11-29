import { CheckCircle2, Wrench, CalendarRange, MessageCircle, HeartHandshake } from 'lucide-react';
import { FEATURED_IMAGES } from '../data/bikes';

const REASONS = [
  {
    title: 'Well-Maintained Bikes',
    description: 'Clean motorcycles and scooters kept in dependable riding condition.',
    icon: CheckCircle2,
  },
  {
    title: 'Flexible Rental Plans',
    description: 'Choose Daily, Weekly, or Monthly rentals tailored to your stay in Coimbatore.',
    icon: CalendarRange,
  },
  {
    title: 'Own Garage Support',
    description: 'Direct servicing and pre-rental inspections through our own VIP Auto Garage.',
    icon: Wrench,
  },
  {
    title: 'Easy WhatsApp Booking',
    description: 'Send your bike choice and dates directly on WhatsApp without complex forms.',
    icon: MessageCircle,
  },
  {
    title: 'Customer-Focused Service',
    description: 'Transparent communication and direct support from our local Coimbatore team.',
    icon: HeartHandshake,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Real Fleet Lineup Photo */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white p-2.5 shadow-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src={FEATURED_IMAGES.fleetLineup.src}
                  alt={FEATURED_IMAGES.fleetLineup.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#064E3B]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 p-3 backdrop-blur-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                    VIP Bike Rentals • Coimbatore
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#064E3B]">
                    Motorcycles &amp; Scooters Under One Roof
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Reasons List */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#064E3B]">
              Why Choose Us
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-4xl">
              Built Around Riders in Coimbatore
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you need a nimble scooter for city errands or a geared motorcycle for longer
              routes, we keep the rental process straightforward and dependable.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {REASONS.map((reason) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={reason.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-[#10B981]/50 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#064E3B]">
                      <Icon className="h-5 w-5 text-[#10B981]" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#064E3B]">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
