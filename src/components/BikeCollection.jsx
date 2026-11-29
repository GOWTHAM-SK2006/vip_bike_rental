import { useState } from 'react';
import { BIKES } from '../data/bikes';
import BikeCard from './BikeCard';
import Reveal from './Reveal';

const CATEGORIES = ['All', 'Motorcycles', 'Scooters'];

export default function BikeCollection({ onBookBike }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBikes =
    activeCategory === 'All'
      ? BIKES
      : BIKES.filter((bike) => bike.category === activeCategory);

  return (
    <section id="bikes" className="bg-[#F4F7F5] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#064E3B] ring-1 ring-emerald-200">
                Our Bike Collection
              </span>
              <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#071A14] sm:text-4xl">
                Real Bikes &amp; Scooters Ready to Ride
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Pick from street motorcycles, sports bikes, cruisers, and gearless scooters.
                Select Daily, Weekly, or Monthly duration and confirm availability on WhatsApp.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="inline-flex w-full self-start rounded-2xl bg-white p-1.5 shadow-xs ring-1 ring-slate-200/80 sm:w-auto"
              role="tablist"
              aria-label="Filter bikes by category"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count =
                  category === 'All'
                    ? BIKES.length
                    : BIKES.filter((b) => b.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`flex-1 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 sm:flex-initial sm:px-4 sm:text-sm cursor-pointer ${
                      isSelected
                        ? 'bg-[#064E3B] text-[#A3E635] shadow-xs'
                        : 'text-slate-600 hover:text-[#071A14]'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bike Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBikes.map((bike, index) => (
            <Reveal key={bike.id} delay={Math.min(index * 55, 280)}>
              <BikeCard bike={bike} onBook={onBookBike} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
