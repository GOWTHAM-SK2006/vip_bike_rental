import { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import WhatsAppIcon from './WhatsAppIcon';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Bikes', href: '#bikes' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-lg"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-[#A3E635] shadow-sm">
            <span className="font-display text-base font-extrabold tracking-tight">VIP</span>
          </div>
          <div className="leading-tight">
            <span className="font-display block text-base font-bold tracking-tight text-[#064E3B] sm:text-lg">
              {BUSINESS_CONFIG.brandName}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-700">
              <MapPin className="h-3 w-3 text-[#10B981]" />
              {BUSINESS_CONFIG.city}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#064E3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#053d2e] active:scale-[0.99] cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
            <span>Book on WhatsApp</span>
          </button>
        </div>

        {/* Mobile Actions: WhatsApp Icon + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            aria-label="Book on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#10B981] text-white shadow-sm transition hover:bg-[#064E3B]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#064E3B] transition hover:bg-emerald-50"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-[#064E3B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
              <span>Book Your Ride on WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
