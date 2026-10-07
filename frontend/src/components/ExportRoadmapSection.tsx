import React from 'react';
import { PushPin } from './PushPin';
import { ShieldCheck, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

interface ExportRoadmapSectionProps {
  onOpenQuoteModal: (commodity?: string) => void;
}

export const ExportRoadmapSection: React.FC<ExportRoadmapSectionProps> = ({ onOpenQuoteModal }) => {
  const steps = [
    {
      step: '01',
      pinColor: 'orange' as const,
      tilt: '-rotate-2 md:-rotate-3',
      containerClass: 'pastel-peach',
      numberColor: 'text-[#c2410c]',
      title: 'APMC Mandi Procurement',
      desc: 'Direct lot bidding across primary APMC mandis in Salem, Nizamabad, Guntur & Kashmir. Zero commission agents, ensuring pure farm-gate pricing passed directly to you.'
    },
    {
      step: '02',
      pinColor: 'blue' as const,
      tilt: 'rotate-2 md:rotate-3',
      containerClass: 'pastel-blue',
      numberColor: 'text-[#1d4ed8]',
      title: 'Lab Purity & APEDA Testing',
      desc: 'Consignments tested in NABL-accredited laboratories for active curcumin levels, moisture content, pesticide residue limits, and microbial compliance for US-FDA/EU norms.'
    },
    {
      step: '03',
      pinColor: 'purple' as const,
      tilt: '-rotate-2 md:-rotate-2',
      containerClass: 'pastel-lavender',
      numberColor: 'text-[#6d28d9]',
      title: 'Vacuum & Private-Label Packaging',
      desc: 'Food-grade multi-layer hermetic bags, vacuum-sealed nitrogen flush packs, or custom retail private-label packaging with full batch traceability and export barcodes.'
    },
    {
      step: '04',
      pinColor: 'red' as const,
      tilt: 'rotate-2 md:rotate-2',
      containerClass: 'pastel-peach',
      numberColor: 'text-[#b91c1c]',
      title: 'Nhava Sheva & Mundra Port Loading',
      desc: 'Temperature & humidity-controlled inland logistics to JNPT/Nhava Sheva and Mundra ports. On-dock stuffing and customs phytosanitary inspections completed before sailing.'
    },
    {
      step: '05',
      pinColor: 'green' as const,
      tilt: '-rotate-1 md:-rotate-2',
      containerClass: 'pastel-green',
      numberColor: 'text-[#047857]',
      title: 'Destination Delivery & Customs Clearance',
      desc: 'Full documentation dispatch (Bill of Lading, Certificate of Origin, Phytosanitary, Lab Analysis & Marine Insurance) ensuring smooth customs release at 50+ ports worldwide.'
    }
  ];

  return (
    <section className="py-24 bg-notebook-ruled border-b border-zinc-200/90 relative overflow-hidden">
      
      {/* Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title matching Skale "How to Build Trust on Your Website" */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-zinc-700 text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#ff6a3d]" />
            <span className="font-extrabold uppercase tracking-wider text-[11px] text-zinc-900">
              Verified 5-Step Process
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight font-['Poppins']">
            How We Build Absolute Trust on Every Export Consignment
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-xl mx-auto">
            From rural farm-gate auctions to international port berths, follow our transparent container-load supply chain roadmap.
          </p>
        </div>

        {/* The Winding Pinboard Roadmap */}
        <div className="relative pt-6 pb-8">
          
          {/* SVG Winding Curved Dashed Line connecting all cards (visible on md+) */}
          <div className="absolute inset-0 pointer-events-none hidden md:block z-0">
            <svg
              className="w-full h-full"
              viewBox="0 0 800 1300"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 280,80 Q 550,180 520,320 T 260,600 T 540,880 T 300,1160"
                className="winding-dashed-line"
              />
            </svg>
          </div>

          {/* Cards Stack */}
          <div className="space-y-12 sm:space-y-16 relative z-10">
            {steps.map((item, index) => {
              const isEven = index % 2 === 1;

              return (
                <div
                  key={item.step}
                  className={`flex flex-col ${isEven ? 'md:items-end' : 'md:items-start'} items-center`}
                >
                  <div
                    className={`tactile-card ${item.tilt} p-6 sm:p-7 max-w-md w-full bg-white relative transition-transform duration-300 hover:rotate-0`}
                  >
                    {/* 3D Glass Push-Pin on Top */}
                    <PushPin color={item.pinColor} size="md" />

                    {/* Pastel Inner Container with Step Number */}
                    <div className={`${item.containerClass} rounded-2xl p-4 mb-4`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-2xl font-black ${item.numberColor} font-['Poppins']`}>
                          {item.step}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider bg-white/70 px-2 py-0.5 rounded-full border border-black/5">
                          Verified Gate
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-zinc-900 font-['Poppins']">
                        {item.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>

                    {/* Bottom Micro Tag */}
                    <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="flex items-center gap-1 text-zinc-500 font-medium">
                        <CheckCircle2 size={13} className="text-emerald-600" />
                        Audited &bull; Travel &amp; Trade Desk
                      </span>
                      <span className="font-mono text-zinc-400 font-bold">Step {index + 1}/5</span>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Roadmap Conclusion Pinned Memo */}
          <div className="mt-16 text-center">
            <div className="inline-block tactile-card p-6 bg-white max-w-lg mx-auto relative tilt-left-sm">
              <PushPin color="green" size="md" />
              <h4 className="text-base font-bold text-zinc-900 mb-1.5 font-['Poppins']">
                Ready to Lock Your Next Consignment?
              </h4>
              <p className="text-xs text-zinc-600 mb-4">
                Get ex-mandi benchmark prices and FOB Nhava Sheva container rates delivered in under 4 hours.
              </p>
              <button
                onClick={() => onOpenQuoteModal()}
                className="tactile-btn btn-tactile-orange px-6 py-3 text-xs uppercase font-extrabold flex items-center gap-2 mx-auto"
              >
                <Zap size={14} className="fill-white" />
                <span>Request Custom Consignment Quote</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
