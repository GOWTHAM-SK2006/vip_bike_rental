import WhatsAppIcon from './WhatsAppIcon';

export default function MobileStickyBar({ onOpenBooking }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-emerald-950/15 bg-white/95 px-3 py-2.5 shadow-[0_-6px_24px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#bikes"
          className="flex-1 rounded-xl border border-[#064E3B]/20 bg-emerald-50 py-2.5 text-center text-xs font-bold text-[#064E3B]"
        >
          Our Bikes
        </a>
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="inline-flex flex-[1.5] items-center justify-center gap-2 rounded-xl bg-[#064E3B] py-2.5 text-xs font-bold text-white shadow-sm"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#A3E635]" />
          <span>Book on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
