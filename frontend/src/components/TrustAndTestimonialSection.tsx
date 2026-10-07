import React, { useState } from 'react';
import { Quote, ShieldCheck, Ship, Globe2, Award } from 'lucide-react';

export const TrustAndTestimonialSection: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Athish helped us structure airtight LC payment terms and direct CIF contracts to Vietnam for our turmeric consignments. His risk mitigation saved us from a ₹40 Lakh payment dispute.",
      name: "RAMESH PATEL",
      role: "Managing Director, Western Spices & Agri Exports",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "Finding verified Chia and Flax Seeds with authentic NABL lab tests from Indian mandis used to be full of broker markups. Athish provided direct mandi pricing and 100% phytosanitary compliance.",
      name: "KAREEM AL-MANSOOR",
      role: "Procurement Partner, Gulf Foodstuff Trading, Dubai UAE",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "His mastery of Incoterms 2020 and JNPT Nhava Sheva port stuffing procedures made our container exports completely transparent. Real trade expertise without the middleman hype.",
      name: "NGUYEN VAN MINH",
      role: "Head of Agri Imports, Delta Food Corp, Ho Chi Minh City",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const tradeInstitutions = [
    { name: "APEDA CERTIFIED", desc: "Agricultural Export Authority" },
    { name: "SPICES BOARD", desc: "Ministry of Commerce India" },
    { name: "JNPT NHAVA SHEVA", desc: "Primary Western Gateway" },
    { name: "MUNDRA PORT", desc: "Container Terminal Desk" },
    { name: "NABL LABS", desc: "Purity & Residue Testing" },
    { name: "US-FDA / EU NORMS", desc: "Phytosanitary Clearance" }
  ];

  const current = testimonials[activeTestimonial];

  return (
    <section className="py-16 md:py-20 bg-[#fafafa] border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" data-reveal-group>
          
          {/* Column 1: TRADE COMPLIANCE & PORT DESKS */}
          <div 
            data-reveal-item
            className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-7 bg-white rounded-3xl border border-zinc-200/90 shadow-2xs"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#f97316] block mb-1">
                Verified Credentials
              </span>
              <h3 className="text-sm font-black uppercase tracking-wider text-zinc-900 font-['Poppins'] mb-5 text-left">
                Trade Networks &amp; Standards
              </h3>
              
              <div className="space-y-3.5 pt-1 text-left">
                {tradeInstitutions.map((inst, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-orange-200 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-[#f97316] shrink-0" />
                      <span className="text-xs font-bold tracking-tight text-zinc-900">
                        {inst.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">
                      {inst.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 text-[11px] text-zinc-400 font-medium text-left">
              Facilitating direct containerized commodity trade across 15+ countries.
            </div>
          </div>

          {/* Column 2: Warm Dark Zinc Testimonial Card */}
          <div 
            data-reveal-item
            className="lg:col-span-5 bg-[#18191b] text-white rounded-3xl p-8 sm:p-9 flex flex-col justify-between shadow-md relative overflow-hidden text-left"
          >
            <div className="space-y-4 relative z-10">
              <div className="text-orange-400">
                <Quote size={28} className="rotate-180 fill-current opacity-80" />
              </div>

              <p className="text-sm sm:text-base font-medium leading-relaxed text-zinc-200">
                &ldquo;{current.quote}&rdquo;
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-800 flex items-center justify-between mt-6">
              <div className="flex items-center gap-3">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-[#f97316]/40"
                />
                <div>
                  <div className="text-xs font-black tracking-wider uppercase text-white font-['Poppins']">
                    {current.name}
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    {current.role}
                  </div>
                </div>
              </div>

              {/* Carousel Indicator Dots */}
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                      i === activeTestimonial ? 'w-5 bg-[#f97316]' : 'bg-zinc-700 hover:bg-zinc-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: TRACK RECORD SUMMARY */}
          <div 
            data-reveal-item
            className="lg:col-span-3 bg-white rounded-3xl p-7 border border-zinc-200/90 flex flex-col items-center justify-center text-center shadow-2xs"
          >
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#f97316] mb-1">
              Track Record
            </span>
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 font-['Poppins'] mb-4">
              Export Closures
            </h3>

            {/* Circular Metric */}
            <div className="my-2 p-4 rounded-2xl bg-orange-50/70 border border-orange-100 w-full">
              <div className="text-3xl font-black text-[#ea580c] font-['Poppins']">
                ₹150 Cr+
              </div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-600 mt-1">
                Export Revenue Generated
              </div>
            </div>

            <div className="w-full space-y-2 pt-3 text-left text-xs font-medium text-zinc-700">
              <div className="flex justify-between py-1 border-b border-zinc-100">
                <span className="text-zinc-500">Deals Closed:</span>
                <strong className="text-zinc-900">20+ Cross-Border</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100">
                <span className="text-zinc-500">Saved in Terms:</span>
                <strong className="text-emerald-700 font-semibold">₹4–5 Cr</strong>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Active Mandis:</span>
                <strong className="text-zinc-900">Gujarat, AP, TN</strong>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

