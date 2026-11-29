import { Bike, UserCheck, CalendarDays, Send } from 'lucide-react';
import BookingForm from './BookingForm';
import Reveal from './Reveal';

const STEPS = [
  {
    step: '01',
    title: 'Select your bike',
    description: 'Pick a motorcycle or scooter from our real Coimbatore fleet.',
    icon: Bike,
  },
  {
    step: '02',
    title: 'Enter your details',
    description: 'Add your name, mobile number, and preferred pickup area.',
    icon: UserCheck,
  },
  {
    step: '03',
    title: 'Choose pickup & return dates',
    description: 'Select Daily, Weekly, or Monthly duration and travel dates.',
    icon: CalendarDays,
  },
  {
    step: '04',
    title: 'Submit through WhatsApp',
    description: 'Opens WhatsApp pre-filled — simply press Send to confirm.',
    icon: Send,
  },
];

export default function BookingSection({ selectedBike, selectedPlan }) {
  return (
    <section id="booking" className="bg-[#F4F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: How Booking Works */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#064E3B] ring-1 ring-emerald-200">
                How Booking Works
              </span>
              <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#071A14] sm:text-4xl">
                Book Your Ride in Four Simple Steps
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                No app download or account registration required. Fill in your trip details and
                send your booking request directly via WhatsApp.
              </p>
            </Reveal>

            <div className="mt-6 space-y-3">
              {STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} delay={idx * 60}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#071A14] text-[#A3E635]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#10B981]">
                          Step {item.step}
                        </span>
                        <h3 className="font-display text-sm font-bold text-[#071A14] sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-emerald-950/5 sm:p-8">
                <div className="mb-5 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-xl font-extrabold text-[#071A14] sm:text-2xl">
                    Quick WhatsApp Booking
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Generates a formatted WhatsApp message for instant confirmation.
                  </p>
                </div>
                <BookingForm initialBike={selectedBike} initialPlan={selectedPlan} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
