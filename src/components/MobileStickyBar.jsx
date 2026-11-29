import { useEffect, useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';

export default function MobileStickyBar({ onOpenBooking }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 340);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 px-3 py-2.5 shadow-[0_-8px_28px_rgba(7,26,20,0.1)] backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#bikes"
          className="flex-1 rounded-xl border border-slate-200 bg-[#F4F7F5] py-2.5 text-center text-xs font-bold text-[#071A14] transition active:scale-95"
        >
          Our Bikes
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="inline-flex flex-[1.5] items-center justify-center gap-2 rounded-xl bg-[#064E3B] py-2.5 text-xs font-bold text-white shadow-sm transition active:scale-95"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
          <span>Book on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
