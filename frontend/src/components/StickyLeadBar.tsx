import React from 'react';
import { MessageSquare, Zap, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

interface StickyLeadBarProps {
  onOpenQuoteModal: () => void;
}

export const StickyLeadBar: React.FC<StickyLeadBarProps> = ({ onOpenQuoteModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-zinc-200/90 px-3 py-2 shadow-2xl md:hidden flex items-center justify-between gap-2 safe-area-pb">
      {/* Direct Call */}
      <a
        href={`tel:${SITE_INFO.phone}`}
        className="flex flex-col items-center justify-center px-2 py-1 text-zinc-700 hover:text-black shrink-0 active:scale-95 transition-transform"
        aria-label="Call Trade Desk"
      >
        <Phone size={17} className="text-[#f97316]" />
        <span className="text-[10px] font-bold mt-0.5 whitespace-nowrap">Call Desk</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Athish, I would like to inquire about agricultural export commodities and market rates.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2.5 px-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-xs active:scale-95 transition-all whitespace-nowrap min-w-0"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare size={15} className="shrink-0" />
        <span className="truncate">WhatsApp</span>
      </a>

      {/* Instant RFQ / Slot Button */}
      <button
        onClick={onOpenQuoteModal}
        className="flex-1 py-2.5 px-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer whitespace-nowrap min-w-0"
        aria-label="Request Quote or Book Slot"
      >
        <Zap size={14} className="fill-white shrink-0" />
        <span className="truncate">Get RFQ</span>
      </button>
    </div>
  );
};
