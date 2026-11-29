import { useEffect, useState } from 'react';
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
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-b border-slate-100 bg-white'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] bg-gradient-to-r from-[#064E3B] via-[#10B981] to-[#A3E635] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071A14] text-[#A3E635] ring-1 ring-[#064E3B]/30 sm:h-10 sm:w-10">
            <span className="font-display text-sm font-extrabold tracking-tight sm:text-base">
              VIP
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-display block text-[15px] font-bold tracking-tight text-[#071A14] sm:text-lg">
              {BUSINESS_CONFIG.brandName}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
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
              className="relative py-1 text-sm font-semibold text-slate-700 transition-colors hover:text-[#064E3B] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-[#10B981] after:transition-all after:duration-200 hover:after:w-full"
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
            className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#071A14] hover:shadow-md active:translate-y-0 cursor-pointer"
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs transition active:scale-95 hover:bg-[#064E3B]"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#071A14] transition active:scale-95 hover:bg-emerald-50"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'max-h-96 border-t border-slate-100 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-[#F4F7F5] hover:text-[#064E3B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white shadow-sm active:scale-[0.99]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
              <span>Book Your Ride on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
