import { useState } from 'react';
import { CalendarClock, CheckCircle2, Camera } from 'lucide-react';
import { RENTAL_PLANS } from '../data/bikes';
import WhatsAppIcon from './WhatsAppIcon';

export default function BikeCard({ bike, onBook }) {
  const [selectedPlan, setSelectedPlan] = useState('daily');
  const [imageIndex, setImageIndex] = useState(0);

  const hasMultiplePhotos = bike.images.length > 1;
  const activeImage = bike.images[imageIndex] || bike.images[0];
  const activeRateText = bike.rates[selectedPlan];

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#10B981]/50 hover:shadow-xl">
      {/* Bike Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={activeImage}
          alt={bike.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
        />

        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-[#064E3B]/90 px-3 py-1 text-xs font-semibold text-[#A3E635] backdrop-blur-sm">
          {bike.badge}
        </span>

        {/* Availability Placeholder Badge */}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#064E3B] shadow-sm backdrop-blur-sm">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
          {bike.availability}
        </span>

        {/* Angle Switcher when multiple real photos exist for the same bike */}
        {hasMultiplePhotos && (
          <button
            type="button"
            onClick={() => setImageIndex((prev) => (prev + 1) % bike.images.length)}
            aria-label={`View another angle of ${bike.name}`}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-black/80 cursor-pointer"
          >
            <Camera className="h-3 w-3 text-[#A3E635]" />
            <span>
              {imageIndex + 1}/{bike.images.length}
            </span>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[#064E3B] sm:text-xl">
              {bike.name}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {bike.transmission} • {bike.fuelNote}
            </p>
          </div>
        </div>

        {/* Daily / Weekly / Monthly Plan Selector */}
        <div className="mt-4">
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <CalendarClock className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Rental Duration</span>
          </p>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
            {RENTAL_PLANS.map((plan) => {
              const isActive = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#064E3B] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#064E3B]'
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editable Tariff Placeholder */}
        <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
            {RENTAL_PLANS.find((p) => p.id === selectedPlan)?.label} Plan
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#064E3B]">
            {activeRateText}
          </p>
        </div>

        {/* Book Now CTA */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() =>
              onBook(
                bike.name,
                RENTAL_PLANS.find((p) => p.id === selectedPlan)?.label || 'Daily'
              )
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#064E3B] active:scale-[0.99] cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
