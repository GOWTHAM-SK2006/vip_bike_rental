import { Bike, UserCheck, CalendarDays, Send } from 'lucide-react';
import BookingForm from './BookingForm';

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
    <section id="booking" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: How Booking Works */}
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#064E3B] ring-1 ring-emerald-200">
              How Booking Works
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-4xl">
              Book Your Ride in Four Simple Steps
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              No app download or account registration required. Fill in your trip details and send
              your booking request directly via WhatsApp.
            </p>

            <div className="mt-7 space-y-3.5">
              {STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#064E3B] text-[#A3E635] shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#10B981]">
                          Step {item.step}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#064E3B]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-emerald-200 bg-white p-5 shadow-xl shadow-emerald-950/5 sm:p-8">
              <div className="mb-5 border-b border-slate-100 pb-4">
                <h3 className="font-display text-xl font-extrabold text-[#064E3B] sm:text-2xl">
                  Quick WhatsApp Booking
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Generates a formatted WhatsApp message for instant confirmation.
                </p>
              </div>
              <BookingForm initialBike={selectedBike} initialPlan={selectedPlan} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
