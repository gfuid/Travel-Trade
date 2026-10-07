import React from 'react';
import { ExternalLink, ArrowRight, ShieldCheck, Ship, FileText, CheckCircle2, TrendingUp } from 'lucide-react';
import { ProductItem } from '../data/initialData';

interface ProductsSectionProps {
  products?: ProductItem[];
  onOrderInquiry: (serviceName: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onOrderInquiry }) => {
  const projects = [
    {
      id: 'chia-seeds',
      title: 'Chia Seeds & Superfoods Export',
      desc: 'Direct lot bidding across Gujarat & Rajasthan APMC mandis. 99.9% purity grade, NABL lab tested and vacuum-sealed for EU & Middle Eastern importers.',
      tags: 'Agri Commodity • APEDA Certified • NABL Tested',
      previewType: 'quality',
    },
    {
      id: 'flax-seeds',
      title: 'Flax Seeds & Oilseeds Logistics',
      desc: 'Multi-ton lot procurement with hermetic nitrogen packaging, on-dock stuffing at JNPT Nhava Sheva and phytosanitary clearance for global ports.',
      tags: 'Bulk Export • Port Logistics • Customs Cleared',
      previewType: 'logistics',
    },
    {
      id: 'trade-intelligence',
      title: 'Trade Intelligence & Advisory',
      desc: 'Author of 87+ widely cited research briefs analyzing US tariff policies, Red Sea route disruptions, Black Sea grain pacts, and bilateral trade pacts.',
      tags: 'Trade Advisory • Geopolitical Analysis • 87+ Briefs',
      previewType: 'research',
    }
  ];

  return (
    <section id="work-section" className="py-20 md:py-24 bg-white border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header: Selected Work on Left, View All Projects on Right */}
        <div className="flex items-end justify-between border-b border-zinc-100 pb-4" data-reveal="fade-up">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
              Track Record &amp; Products
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
              Selected Trade Engagements
            </h2>
            <div className="orange-underline" />
          </div>

          <button
            onClick={() => onOrderInquiry('All Commodities & Inquiries')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-800 hover:text-[#f97316] transition-colors group cursor-pointer"
          >
            <span>Request Quotation</span>
            <ArrowRight size={13} className="text-[#f97316] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3 Selected Trade Cards (matching clean portfolio card styling) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-reveal-group>
          {projects.map((p) => (
            <div
              key={p.id}
              data-reveal-item
              onClick={() => onOrderInquiry(p.title)}
              className="work-card group cursor-pointer text-left flex flex-col justify-between"
            >
              {/* Warm Peach Preview Box with Trade Metrics & Badges */}
              <div className="bg-[#fff7ed] p-6 h-52 flex items-center justify-center relative overflow-hidden border-b border-[#fed7aa]/30">
                {p.previewType === 'quality' && (
                  <div className="w-full max-w-[220px] bg-white rounded-xl shadow-sm border border-orange-200/80 p-3 space-y-2.5 transition-transform duration-300 group-hover:scale-105">
                    <div className="flex items-center justify-between pb-1.5 border-b border-zinc-100">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-[#f97316]" />
                        <span className="text-[10px] font-bold text-zinc-900">APEDA Quality Pass</span>
                      </div>
                      <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700">99.9% Purity</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>Curcumin / Omega-3:</span>
                        <strong className="text-zinc-900">Lab Tested</strong>
                      </div>
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>Packaging:</span>
                        <strong className="text-zinc-900">Vacuum Hermetic</strong>
                      </div>
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>APMC Mandi:</span>
                        <strong className="text-orange-600 font-semibold">Direct Farm-Gate</strong>
                      </div>
                    </div>
                  </div>
                )}

                {p.previewType === 'logistics' && (
                  <div className="w-full max-w-[220px] bg-white rounded-xl shadow-sm border border-blue-200/80 p-3 space-y-2.5 transition-transform duration-300 group-hover:scale-105">
                    <div className="flex items-center justify-between pb-1.5 border-b border-zinc-100">
                      <div className="flex items-center gap-1.5">
                        <Ship size={14} className="text-blue-600" />
                        <span className="text-[10px] font-bold text-zinc-900">Ocean Freight</span>
                      </div>
                      <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">JNPT / Mundra</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>Phytosanitary:</span>
                        <strong className="text-emerald-600 font-semibold">100% Cleared</strong>
                      </div>
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>FOB / CIF Terms:</span>
                        <strong className="text-zinc-900">Incoterms 2020</strong>
                      </div>
                      <div className="flex justify-between text-[9px] text-zinc-600">
                        <span>Destination Ports:</span>
                        <strong className="text-zinc-900">50+ Global</strong>
                      </div>
                    </div>
                  </div>
                )}

                {p.previewType === 'research' && (
                  <div className="w-full max-w-[220px] bg-white rounded-xl shadow-sm border border-amber-200/80 p-3 space-y-2.5 transition-transform duration-300 group-hover:scale-105">
                    <div className="flex items-center justify-between pb-1.5 border-b border-zinc-100">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-[#f97316]" />
                        <span className="text-[10px] font-bold text-zinc-900">Mandi Price Index</span>
                      </div>
                      <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-orange-50 text-orange-700">87 Briefs</span>
                    </div>
                    {/* Mini Wave / Chart Line */}
                    <div className="h-8 bg-zinc-50 rounded flex items-end p-1.5 gap-1.5">
                      <div className="w-1/5 h-3 bg-orange-300 rounded-t" />
                      <div className="w-1/5 h-5 bg-orange-400 rounded-t" />
                      <div className="w-1/5 h-4 bg-orange-300 rounded-t" />
                      <div className="w-1/5 h-7 bg-[#ea580c] rounded-t" />
                      <div className="w-1/5 h-6 bg-orange-500 rounded-t" />
                    </div>
                    <div className="flex justify-between text-[9px] text-zinc-600 pt-0.5">
                      <span>Languages:</span>
                      <strong className="text-zinc-900 font-semibold">English, Thai, RU, AR</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Meta below Preview */}
              <div className="p-5 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base font-bold text-zinc-950 font-['Poppins'] group-hover:text-[#f97316] transition-colors">
                    {p.title}
                  </h3>
                  <ExternalLink size={13} className="text-[#f97316] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                  {p.desc}
                </p>

                <div className="text-[11px] text-zinc-400 pt-1 font-medium">
                  {p.tags}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

