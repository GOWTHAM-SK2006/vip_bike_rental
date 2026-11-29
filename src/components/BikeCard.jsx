import { useState } from 'react';
import { CalendarClock, Camera } from 'lucide-react';
import { RENTAL_PLANS } from '../data/bikes';
import WhatsAppIcon from './WhatsAppIcon';

export default function BikeCard({ bike, onBook }) {
  const [selectedPlan, setSelectedPlan] = useState('daily');
  const [imageIndex, setImageIndex] = useState(0);

  const hasMultiplePhotos = bike.images.length > 1;
  const activeImage = bike.images[imageIndex] || bike.images[0];
  const activeRateText = bike.rates[selectedPlan];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#10B981]/60 hover:shadow-xl hover:shadow-emerald-950/5 sm:rounded-3xl">
      {/* Unobstructed Bike Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={activeImage}
          alt={bike.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Single Clean Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-[#071A14]/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#A3E635] backdrop-blur-sm">
          {bike.badge}
        </span>

        {/* Angle Switcher when multiple real photos exist */}
        {hasMultiplePhotos && (
          <button
            type="button"
            onClick={() => setImageIndex((prev) => (prev + 1) % bike.images.length)}
            aria-label={`View another angle of ${bike.name}`}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#071A14] shadow-xs backdrop-blur-sm transition hover:bg-white active:scale-95 cursor-pointer"
          >
            <Camera className="h-3 w-3 text-[#10B981]" />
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
            <h3 className="font-display text-lg font-bold tracking-tight text-[#071A14]">
              {bike.name}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {bike.transmission} • {bike.fuelNote}
            </p>
          </div>
        </div>

        {/* Clean Availability Status Pill */}
        <div className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F4F7F5] px-2.5 py-1 text-[11px] font-semibold text-[#064E3B] ring-1 ring-emerald-200/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          <span>{bike.availability}</span>
        </div>

        {/* Daily / Weekly / Monthly Plan Selector */}
        <div className="mt-3.5">
          <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <CalendarClock className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Rental Duration</span>
          </p>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F4F7F5] p-1">
            {RENTAL_PLANS.map((plan) => {
              const isActive = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`rounded-lg py-1.5 text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#064E3B] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#071A14]'
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editable Tariff Placeholder */}
        <div className="mt-3 rounded-xl border border-slate-200/80 bg-[#F9FBFA] px-3 py-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#10B981]">
            {RENTAL_PLANS.find((p) => p.id === selectedPlan)?.label} Plan
          </p>
          <p className="mt-0.5 text-xs font-semibold text-slate-700">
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
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#071A14] active:scale-[0.98] cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </article>
  );
}
