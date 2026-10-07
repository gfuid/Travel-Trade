import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

interface TopTickerBarProps {
  onOpenQuoteModal?: (commodity?: string) => void;
}

export const TopTickerBar: React.FC<TopTickerBarProps> = ({ onOpenQuoteModal }) => {
  const tickerItems = [
    { text: 'Salem Turmeric Finger (Curcumin 4.5%+) ₹156/kg (Mandi Upward)', commodity: 'Turmeric' },
    { text: 'Kashmiri Mongra Saffron Grade-A+ Fresh Harvest Lot Ready', commodity: 'Saffron' },
    { text: 'Malabar Bold Black Pepper (550 GL) ₹580/kg FOB JNPT', commodity: 'Black Pepper' },
    { text: 'Guntur Teja Stemless Red Chilli ₹210/kg (Mandi Stable)', commodity: 'Red Chilli' },
    { text: 'Export Chia & Flax Seeds 99.9% Purity (APEDA & NABL Certified)', commodity: 'Chia Seeds' },
    { text: 'Container FOB / CIF Quotes Delivered in < 4 Hours', commodity: 'General Export Inquiry' }
  ];

  return (
    <div className="bg-[#18191b] text-zinc-300 text-xs border-b border-zinc-800 relative z-30 select-none py-1.5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left: Clean Badge & Marquee */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-900 text-white font-bold text-[10px] tracking-wide shrink-0 border border-zinc-700 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-extrabold text-emerald-400">LIVE MANDI DESK</span>
          </div>

          <div className="overflow-hidden whitespace-nowrap relative w-full">
            <div className="animate-marquee flex items-center gap-8 text-[11.5px] text-zinc-300 font-medium">
              {tickerItems.concat(tickerItems).map((item, i) => (
                <button
                  key={i}
                  onClick={() => onOpenQuoteModal && onOpenQuoteModal(item.commodity)}
                  className="inline-flex items-center gap-2 hover:text-[#f97316] transition-colors cursor-pointer text-left"
                >
                  <span>{item.text}</span>
                  <span className="text-zinc-600 font-bold">•</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Clean Phone & RFQ Desk button */}
        <div className="hidden md:flex items-center gap-3 shrink-0 text-xs">
          <button
            onClick={() => onOpenQuoteModal && onOpenQuoteModal('Mandi Quote')}
            className="text-[11px] text-[#f97316] hover:text-orange-300 font-bold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Request Spot Rate</span>
            <ArrowRight size={11} />
          </button>
          <span className="text-zinc-700">|</span>
          <a
            href={`tel:${SITE_INFO.phone}`}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors font-semibold"
          >
            <Phone size={11} className="text-[#f97316]" />
            <span>{SITE_INFO.phone}</span>
          </a>
        </div>

      </div>
    </div>
  );
};

