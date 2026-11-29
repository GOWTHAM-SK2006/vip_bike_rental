import { useState } from 'react';
import { BIKES } from '../data/bikes';
import BikeCard from './BikeCard';

const CATEGORIES = ['All', 'Motorcycles', 'Scooters'];

export default function BikeCollection({ onBookBike }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredBikes =
    activeCategory === 'All'
      ? BIKES
      : BIKES.filter((bike) => bike.category === activeCategory);

  return (
    <section id="bikes" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#064E3B] ring-1 ring-emerald-200">
              Our Bike Collection
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-4xl">
              Real Bikes &amp; Scooters Ready to Ride
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Choose from street motorcycles, sports bikes, cruisers, and easy gearless scooters.
              Select Daily, Weekly, or Monthly options and confirm live availability on WhatsApp.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="inline-flex w-full self-start rounded-2xl bg-slate-100 p-1.5 sm:w-auto"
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
                  className={`flex-1 rounded-xl px-4 py-2 text-xs font-bold transition sm:flex-initial sm:text-sm cursor-pointer ${
                    isSelected
                      ? 'bg-[#064E3B] text-[#A3E635] shadow-sm'
                      : 'text-slate-600 hover:text-[#064E3B]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Bike Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBikes.map((bike) => (
            <BikeCard key={bike.id} bike={bike} onBook={onBookBike} />
          ))}
        </div>
      </div>
    </section>
  );
}
