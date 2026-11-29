import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="bg-[#071A14] pb-24 pt-12 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A3E635] text-[#071A14]">
                <span className="font-display text-base font-extrabold">VIP</span>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_CONFIG.brandName}
                </p>
                <p className="text-xs text-emerald-300">
                  Backed by {BUSINESS_CONFIG.garageName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Two-wheeler rentals in {BUSINESS_CONFIG.city} supported by our own auto garage for
              regular maintenance and pre-rental inspections.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A3E635]">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#bikes" className="transition hover:text-white">
                  Our Bikes
                </a>
              </li>
              <li>
                <a href="#garage" className="transition hover:text-white">
                  Own Auto Garage
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-white">
                  About &amp; Why Us
                </a>
              </li>
              <li>
                <a href="#booking" className="transition hover:text-white">
                  How Booking Works
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#A3E635]">
              Coimbatore Contact
            </p>
            <div className="mt-3 space-y-2.5 text-sm">
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>New Siddhapudur, Coimbatore</span>
              </p>
              {BUSINESS_CONFIG.whatsappNumbers.map((num) => (
                <div key={num.id} className="flex items-center gap-3">
                  <a
                    href={num.telHref}
                    className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-[#A3E635]"
                  >
                    <Phone className="h-4 w-4 text-[#10B981]" />
                    <span>+91 {num.display}</span>
                  </a>
                  <a
                    href={buildQuickWhatsAppUrl(num.e164)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${num.display}`}
                    className="rounded-lg bg-white/10 p-1.5 text-[#A3E635] transition hover:bg-white/20"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.brandName},{' '}
            {BUSINESS_CONFIG.city}.
          </p>
          <p>Tariff &amp; live availability confirmed directly via WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
