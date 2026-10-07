import React from 'react';
import { MessageSquare, Zap, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

interface StickyLeadBarProps {
  onOpenQuoteModal: () => void;
}

export const StickyLeadBar: React.FC<StickyLeadBarProps> = ({ onOpenQuoteModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-zinc-200 px-4 py-2.5 shadow-2xl md:hidden flex items-center justify-between gap-2">
      {/* Direct Call */}
      <a
        href={`tel:${SITE_INFO.phone}`}
        className="flex flex-col items-center justify-center p-1.5 text-zinc-700 hover:text-black shrink-0"
      >
        <Phone size={18} className="text-[#f97316]" />
        <span className="text-[10px] font-bold mt-0.5">Call Desk</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent('Hello Athish, I would like to inquire about agricultural export commodities and market rates.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-2 px-3 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all"
      >
        <MessageSquare size={16} />
        <span>WhatsApp</span>
      </a>

      {/* Instant RFQ Button */}
      <button
        onClick={onOpenQuoteModal}
        className="flex-1 py-2 px-3 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
      >
        <Zap size={15} className="fill-white" />
        <span>Get RFQ</span>
      </button>
    </div>
  );
};
