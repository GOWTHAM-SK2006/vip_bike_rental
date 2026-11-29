import { CheckCircle2, Wrench, CalendarRange, MessageCircle, HeartHandshake } from 'lucide-react';
import { FEATURED_IMAGES } from '../data/bikes';
import Reveal from './Reveal';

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
    <section id="about" className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Real Fleet Lineup Photo */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7F5] p-2 shadow-md">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <img
                    src={FEATURED_IMAGES.fleetLineup.src}
                    alt={FEATURED_IMAGES.fleetLineup.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-2 rounded-2xl bg-white px-3.5 py-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
                    VIP Bike Rentals • Coimbatore
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#071A14] sm:text-sm">
                    Motorcycles &amp; Scooters Under One Roof
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Reasons List */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <span className="inline-block rounded-full bg-[#F4F7F5] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#064E3B] ring-1 ring-emerald-200">
                Why Choose Us
              </span>
              <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#071A14] sm:text-4xl">
                Built Around Riders in Coimbatore
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether you need a nimble scooter for city errands or a geared motorcycle for
                longer routes, we keep the rental process straightforward and dependable.
              </p>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {REASONS.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <Reveal key={reason.title} delay={idx * 55}>
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#F9FBFA] p-4 transition-all duration-200 hover:border-[#10B981]/50 hover:bg-white hover:shadow-md">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-[#A3E635]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#071A14] sm:text-base">
                          {reason.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
