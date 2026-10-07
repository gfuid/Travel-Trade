import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Clock, ShieldCheck, Zap, MessageSquare, ArrowUpRight } from 'lucide-react';
import { MarketRate, SITE_INFO } from '../data/initialData';
import { PushPin } from './PushPin';

interface MarketTrendsProps {
  rates: MarketRate[];
  onQuoteClick: (commodityName: string) => void;
}

export const MarketTrends: React.FC<MarketTrendsProps> = ({ rates, onQuoteClick }) => {
  const [filter, setFilter] = useState<'all' | 'spices' | 'upward'>('all');

  const filteredRates = rates.filter((r) => {
    if (filter === 'upward') return r.trendType === 'upward' || r.trend.toLowerCase().includes('up');
    return true;
  });

  const handleWhatsAppRateInquiry = (rateName: string, price: string) => {
    const text = `Hello Athish, I am inquiring about the live mandi rate of ${rateName} (${price}) listed on Travel & Trade. Please share today's export supply quotation.`;
    window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="market-section" className="py-20 bg-pinboard border-b border-zinc-200/90 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-zinc-700 text-xs font-semibold shadow-xs mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-extrabold uppercase tracking-wider text-[11px] text-zinc-900">
                LIVE COMMODITY INTELLIGENCE
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight font-['Poppins']">
              Mandi Benchmarks &amp; Export Feasibility
            </h2>
            
            <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-xl">
              Authentic spot benchmark prices monitored directly from primary APMC mandis to help clients analyze true export margins and negotiate confidently.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-zinc-600 bg-white px-4 py-2 rounded-2xl border border-zinc-200 shadow-xs">
              <Clock size={14} className="text-emerald-600" />
              <span className="font-semibold">Curated Daily by Trade Desk</span>
            </div>

            <button
              onClick={() => onQuoteClick('Mandi Feasibility Advisory')}
              className="tactile-btn btn-tactile-dark px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5"
            >
              <Zap size={14} className="text-amber-400" />
              <span>Inquire Price Feasibility</span>
            </button>
          </div>
        </div>

        {/* Pinned Commodity Rate Cards Grid (Claymorphic Pinboard Style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRates.map((rate, idx) => {
            const isUp = rate.trendType === 'upward' || rate.trend.toLowerCase().includes('up');
            const isDown = rate.trendType === 'downward' || rate.trend.toLowerCase().includes('down');
            const pinColors = ['orange', 'blue', 'green', 'purple', 'red'] as const;
            const pinColor = pinColors[idx % pinColors.length];
            const tilts = ['tilt-left-sm', 'tilt-right-sm', ''];
            const tilt = tilts[idx % tilts.length];

            return (
              <div
                key={rate.id}
                className={`tactile-card ${tilt} p-6 bg-white relative flex flex-col justify-between`}
              >
                <PushPin color={pinColor} size="sm" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                      Mandi Benchmark
                    </span>
                    
                    {isUp && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <TrendingUp size={12} />
                        Upward
                      </span>
                    )}
                    {isDown && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                        <TrendingDown size={12} />
                        Downward
                      </span>
                    )}
                    {!isUp && !isDown && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                        <Minus size={12} />
                        Stable
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-zinc-900 font-['Poppins']">
                    {rate.name}
                  </h3>

                  {/* Clean Rate Box */}
                  <div className="pastel-green rounded-2xl p-4 my-4 flex items-baseline justify-between">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        Current Spot Price
                      </div>
                      <div className="text-2xl font-black text-emerald-950 font-['Poppins'] mt-0.5">
                        {rate.price}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700">
                      Ex-Mandi
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleWhatsAppRateInquiry(rate.name, rate.price)}
                    className="p-2.5 rounded-xl text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all border border-zinc-200 hover:border-emerald-200"
                    title="Inquire via WhatsApp"
                  >
                    <MessageSquare size={16} />
                  </button>

                  <button
                    onClick={() => onQuoteClick(rate.name)}
                    className="tactile-btn btn-tactile-dark px-4 py-2.5 text-xs uppercase font-extrabold flex-1 flex items-center justify-center gap-1.5"
                  >
                    <span>Inquire Feasibility</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Board Footer Info */}
        <div className="mt-8 bg-white rounded-2xl border border-zinc-200/90 p-4 px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
            <span>* Rates reflect primary ex-mandi lot transactions. CIF destination prices quoted on inquiry.</span>
          </div>
          <button
            onClick={() => onQuoteClick('Full Container Load (FCL)')}
            className="font-bold text-zinc-900 hover:text-emerald-700 flex items-center gap-1 shrink-0"
          >
            <span>Get 20ft/40ft Container Load FOB Nhava Sheva Rates &rarr;</span>
          </button>
        </div>

      </div>
    </section>
  );
};
