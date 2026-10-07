import React, { useState } from 'react';
import { MessageSquare, X, ShieldCheck } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

export const WhatsAppWidget: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = () => {
    const text = encodeURIComponent(
      'Hello Athish, I am inquiring about agricultural commodities and live export rates on Travel & Trade. Please share details.'
    );
    window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden md:flex flex-col items-end gap-2.5 select-none">
      
      {/* Expanded Tactile Chat Memo Card */}
      {expanded && (
        <div className="bg-white rounded-2xl p-4 max-w-xs w-72 mb-1 shadow-2xl border border-zinc-200 animate-in fade-in slide-in-from-bottom-3 duration-200 text-left">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-zinc-200 shadow-2xs">
                <img
                  src={SITE_INFO.founderPhoto}
                  alt="Athish Ravikanth"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/hero_reference_portrait.jpg';
                  }}
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-zinc-900">Athish Ravikanth</div>
                <div className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span>Trade Desk Active</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setExpanded(false)}
              className="text-zinc-400 hover:text-zinc-700 p-1 cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          <p className="text-xs text-zinc-600 mb-3 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
            &ldquo;Looking for live mandi rates, spice specs, or container FOB/CIF pricing? Send me a quick WhatsApp note.&rdquo;
          </p>

          <button
            onClick={handleClick}
            className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl text-xs uppercase font-extrabold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <MessageSquare size={14} className="fill-white" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      )}

      {/* Tactile Floating Action Pill */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setExpanded(!expanded)}
          className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-zinc-200/90 shadow-md text-xs font-bold text-zinc-800 hover:bg-zinc-50 transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Direct Trade Desk</span>
        </button>

        <button
          onClick={handleClick}
          className="w-12 h-12 rounded-2xl bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Direct WhatsApp Trade Desk"
          aria-label="Direct WhatsApp Trade Desk"
        >
          <MessageSquare size={22} className="fill-white text-white" />
        </button>
      </div>

    </div>
  );
};

