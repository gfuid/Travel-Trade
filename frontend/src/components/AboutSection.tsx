import React from 'react';
import { Globe2, CheckCircle2, ShieldCheck, Ship, TrendingUp, Award, Quote } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

interface AboutSectionProps {
  onLearnMore?: () => void;
  onBlogClick?: () => void;
  onConsultationClick?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onConsultationClick }) => {
  const highlights = [
    { icon: Globe2, title: 'Decade+ in Global Trade' },
    { icon: CheckCircle2, title: 'Direct Mandi Sourcing' },
    { icon: ShieldCheck, title: 'APEDA & NABL Certified' },
    { icon: Ship, title: 'Nhava Sheva & Mundra Ports' },
    { icon: TrendingUp, title: '87+ Research Briefs' },
    { icon: Award, title: 'Zero-Broker Transparency' }
  ];

  return (
    <section id="about-section" className="py-20 md:py-24 bg-white border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Authentic Portrait / Illustration */}
          <div className="lg:col-span-5 flex justify-center" data-reveal="slide-right">
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border border-zinc-200/90 shadow-lg group bg-zinc-50 p-2.5">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-zinc-900">
                <img
                  src={SITE_INFO.founderPhoto}
                  alt="Athish Ravikanth - Founder of Travel & Trade"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/hero_reference_portrait.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 text-white text-left">
                  <div className="text-base font-bold font-['Poppins']">Athish Ravikanth</div>
                  <div className="text-[11px] text-zinc-300">Principal Trade Consultant &amp; Founder</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & 6 Badges */}
          <div className="lg:col-span-7 space-y-6 text-left" data-reveal="slide-left">
            
            {/* Heading with Orange Curved Underline */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
                Founder Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
                About Athish Ravikanth
              </h2>
              <div className="orange-underline" />
            </div>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
              I am the driving force behind <strong className="text-zinc-950 font-semibold">Travel &amp; Trade</strong>, with over a decade of boots-on-the-ground experience in international commerce and agricultural commodity exports. Since 2016, I have helped global buyers and Indian enterprises establish transparent, high-yield trade relationships across 15+ countries.
            </p>

            <div className="p-4 rounded-xl bg-orange-50/60 border-l-3 border-[#f97316] text-xs sm:text-sm text-zinc-700 leading-relaxed italic flex items-start gap-3">
              <Quote size={20} className="text-[#f97316] shrink-0 mt-0.5" />
              <span>
                &ldquo;The world of international trade is full of broker speculation and hidden markups. My mission is to cut through that noise with authentic mandi pricing, verified lab standards, and reliable logistics.&rdquo;
              </span>
            </div>

            {/* 6 Feature Badges (Exact 2x3 or 3x2 grid matching reference) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2" data-reveal-group>
              {highlights.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    data-reveal-item
                    className="flex items-center gap-2.5 p-2 rounded-xl transition-all duration-200 group cursor-default bg-zinc-50/80 hover:bg-orange-50/50 border border-zinc-100 hover:border-orange-100"
                  >
                    <IconComp size={18} className="text-[#f97316] shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-bold text-zinc-800 leading-tight">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

