import { MapPin, Phone, ExternalLink, Clock } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function ContactSection({ onOpenBooking }) {
  return (
    <section id="contact" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#064E3B]">
            Contact Us
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#064E3B] sm:text-4xl">
            Visit or Reach {BUSINESS_CONFIG.brandName}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Serving riders across {BUSINESS_CONFIG.city} with direct phone and WhatsApp support.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-extrabold text-[#064E3B]">
              {BUSINESS_CONFIG.brandName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#10B981]">
              {BUSINESS_CONFIG.city}, Tamil Nadu
            </p>

            <div className="mt-6 space-y-5">
              {/* Address Placeholder */}
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#064E3B]">
                  <MapPin className="h-5 w-5 text-[#10B981]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-800">
                    {BUSINESS_CONFIG.areaPlaceholder}
                  </p>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#064E3B]">
                  <Phone className="h-5 w-5 text-[#10B981]" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone &amp; WhatsApp Numbers
                  </p>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                    {BUSINESS_CONFIG.whatsappNumbers.map((num) => (
                      <div
                        key={num.id}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-3"
                      >
                        <p className="text-[11px] font-semibold text-slate-500">
                          {num.label}
                        </p>
                        <a
                          href={num.telHref}
                          className="mt-0.5 block text-base font-extrabold text-[#064E3B] hover:text-[#10B981]"
                        >
                          +91 {num.display}
                        </a>
                        <a
                          href={buildQuickWhatsAppUrl(num.e164)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#10B981] hover:text-[#064E3B]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">
                    Additional landline / desk number placeholder — editable in{' '}
                    <code className="rounded bg-slate-100 px-1 py-0.5 text-[10px]">
                      src/config/business.js
                    </code>
                  </p>
                </div>
              </div>

              {/* Hours Placeholder */}
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#064E3B]">
                  <Clock className="h-5 w-5 text-[#10B981]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Service Hours
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">
                    {BUSINESS_CONFIG.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary WhatsApp Booking Button */}
            <div className="mt-7 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#053d2e] sm:w-auto cursor-pointer"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
                <span>Open WhatsApp Booking Form</span>
              </button>
            </div>
          </div>

          {/* Google Maps Location Placeholder */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-[#064E3B] to-[#043629] p-6 text-white shadow-sm sm:p-8 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#A3E635]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps Location Placeholder</span>
              </span>
              <h3 className="font-display mt-4 text-2xl font-bold text-white">
                {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.city}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
                {BUSINESS_CONFIG.googleMapsPlaceholderNote}
              </p>
            </div>

            {/* Map visual placeholder card */}
            <div className="my-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#A3E635]/40 bg-emerald-950/40 p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A3E635] text-[#064E3B] shadow-lg">
                <MapPin className="h-7 w-7" />
              </div>
              <p className="mt-3 text-base font-bold text-white">
                New Siddhapudur, Coimbatore
              </p>
              <p className="mt-1 max-w-sm text-xs text-emerald-100/80">
                Embed your verified Google Maps iframe or exact pin coordinates here once finalized.
              </p>
              <a
                href={BUSINESS_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#10B981] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#A3E635] hover:text-[#064E3B]"
              >
                <span>Open Map Search (Coimbatore)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <p className="text-xs text-emerald-200/80">
              Tip: Need pickup directions? Message us on WhatsApp and our team will share the live
              shop pin directly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
