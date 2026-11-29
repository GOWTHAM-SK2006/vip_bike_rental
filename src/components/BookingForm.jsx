import { useEffect, useState } from 'react';
import { Calendar, Info, MapPin, Phone, User, Bike } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { BIKES, RENTAL_PLANS } from '../data/bikes';
import { buildWhatsAppBookingUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function BookingForm({
  initialBike = BIKES[0].name,
  initialPlan = 'Daily',
  compact = false,
  onSubmitted,
}) {
  const today = getTodayIso();

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedBike, setSelectedBike] = useState(initialBike);
  const [rentalPlan, setRentalPlan] = useState(initialPlan);
  const [pickupDate, setPickupDate] = useState(today);
  const [returnDate, setReturnDate] = useState(today);
  const [pickupLocation, setPickupLocation] = useState(
    BUSINESS_CONFIG.pickupSuggestions[0]
  );
  const [businessNumber, setBusinessNumber] = useState(
    BUSINESS_CONFIG.whatsappNumbers[0].e164
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialBike) setSelectedBike(initialBike);
  }, [initialBike]);

  useEffect(() => {
    if (initialPlan) setRentalPlan(initialPlan);
  }, [initialPlan]);

  const handlePickupDateChange = (value) => {
    setPickupDate(value);
    if (returnDate && value && returnDate < value) {
      setReturnDate(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!customerName.trim()) {
      setError('Please enter your name.');
      return;
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!pickupDate || !returnDate) {
      setError('Please choose both pickup and return dates.');
      return;
    }

    if (returnDate < pickupDate) {
      setError('Return date cannot be earlier than pickup date.');
      return;
    }

    if (!pickupLocation.trim()) {
      setError('Please enter or select your pickup location in Coimbatore.');
      return;
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      customerName,
      phoneNumber,
      selectedBike,
      rentalPlan,
      pickupDate,
      returnDate,
      pickupLocation,
      businessNumberE164: businessNumber,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (onSubmitted) onSubmitted();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 sm:text-sm"
        >
          {error}
        </div>
      )}

      {/* Name & Phone */}
      <div className={`grid gap-3.5 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
            <User className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Your Name *</span>
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
          />
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
            <Phone className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Phone Number *</span>
          </label>
          <input
            type="tel"
            required
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="e.g. 98765 43210"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
          />
        </div>
      </div>

      {/* Bike & Rental Duration */}
      <div className={`grid gap-3.5 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
            <Bike className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Select Bike / Scooter *</span>
          </label>
          <select
            value={selectedBike}
            onChange={(e) => setSelectedBike(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
          >
            {BIKES.map((bike) => (
              <option key={bike.id} value={bike.name}>
                {bike.name} ({bike.badge})
              </option>
            ))}
            <option value="Any Available Bike / Need Recommendation">
              Any Available Bike / Need Recommendation
            </option>
          </select>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-bold text-[#064E3B]">
            Rental Plan
          </span>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
            {RENTAL_PLANS.map((plan) => {
              const active = rentalPlan === plan.label;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setRentalPlan(plan.label)}
                  className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#064E3B] text-[#A3E635] shadow-xs'
                      : 'text-slate-600 hover:text-[#064E3B]'
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pickup & Return Dates */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
            <Calendar className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Pickup Date *</span>
          </label>
          <input
            type="date"
            required
            min={today}
            value={pickupDate}
            onChange={(e) => handlePickupDateChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
          />
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
            <Calendar className="h-3.5 w-3.5 text-[#10B981]" />
            <span>Return Date *</span>
          </label>
          <input
            type="date"
            required
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
          />
        </div>
      </div>

      {/* Pickup Location */}
      <div>
        <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#064E3B]">
          <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
          <span>Pickup Location (Coimbatore) *</span>
        </label>
        <input
          type="text"
          required
          value={pickupLocation}
          onChange={(e) => setPickupLocation(e.target.value)}
          placeholder="Enter Coimbatore pickup area"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#10B981]/25"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {BUSINESS_CONFIG.pickupSuggestions.map((place) => (
            <button
              key={place}
              type="button"
              onClick={() => setPickupLocation(place)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                pickupLocation === place
                  ? 'border-[#064E3B] bg-[#064E3B] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-[#10B981]'
              }`}
            >
              {place}
            </button>
          ))}
        </div>
      </div>

      {/* Select Configurable Business WhatsApp Number */}
      <div>
        <span className="mb-1.5 block text-xs font-bold text-[#064E3B]">
          Send Booking To WhatsApp Number
        </span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {BUSINESS_CONFIG.whatsappNumbers.map((num) => {
            const isSelected = businessNumber === num.e164;
            return (
              <button
                key={num.id}
                type="button"
                onClick={() => setBusinessNumber(num.e164)}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-[#064E3B] bg-emerald-50 text-[#064E3B] ring-1 ring-[#064E3B]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'
                }`}
              >
                <div>
                  <span className="block text-[11px] font-semibold text-slate-500">
                    {num.label}
                  </span>
                  <span className="text-sm font-bold">+91 {num.display}</span>
                </div>
                <WhatsAppIcon
                  className={`h-5 w-5 ${
                    isSelected ? 'text-[#10B981]' : 'text-slate-400'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#053d2e] active:scale-[0.99] sm:text-base cursor-pointer"
      >
        <WhatsAppIcon className="h-5 w-5 text-[#A3E635]" />
        <span>Continue to WhatsApp Booking</span>
      </button>

      {/* Clear User Send Notice */}
      <div className="flex items-start gap-2 rounded-xl bg-emerald-50/90 px-3.5 py-2.5 text-xs text-emerald-900 border border-emerald-200/80">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
        <p className="leading-relaxed">
          Your booking details will open pre-filled in WhatsApp Click-to-Chat.{' '}
          <span className="font-semibold">
            Each WhatsApp message requires you to press Send inside WhatsApp
          </span>{' '}
          to submit your booking inquiry.
        </p>
      </div>
    </form>
  );
}
