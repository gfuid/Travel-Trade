import React from 'react';
import { ArrowDown, Quote, Users, Globe2, Award, ArrowRight, ShieldCheck, Ship } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

export const OurStoryPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen font-['DM_Sans'] text-left">
      
      {/* Hero Section matching Brand Colors */}
      <section className="bg-[#18191b] text-white pt-24 pb-28 px-6 text-center relative overflow-hidden">
        <div className="max-w-5xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#f97316] text-xs font-bold uppercase tracking-wider border border-[#f97316]/30">
            <Award size={14} />
            <span>GLOBAL AGRI EXPORT DESK</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-['Poppins'] leading-tight sm:leading-none">
            Your success is my commitment &ndash; <br className="hidden sm:inline" />
            I take this <span className="text-[#f97316]">seriously.</span>
          </h1>

          <p className="text-base text-zinc-300 max-w-2xl mx-auto font-normal">
            Demystifying global trade, cutting through broker speculation, and empowering exporters with authentic mandi pricing and verified logistics.
          </p>

          <div className="pt-4">
            <span className="text-4xl sm:text-5xl inline-block animate-bounce font-light opacity-90 text-[#f97316]">
              &darr;
            </span>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Founder Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Photo & Badges */}
          <div className="lg:col-span-5" data-reveal="slide-right">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-zinc-200/90 bg-zinc-100">
              <img
                src={SITE_INFO.founderPhoto}
                alt="Athish Ravikanth - Founder of Travel & Trade"
                className="w-full h-auto object-cover max-h-[550px]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/hero_reference_portrait.jpg';
                }}
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 text-white text-left">
                <div className="text-xl font-bold font-['Poppins']">Athish Ravikanth</div>
                <div className="text-xs text-zinc-300">Founder &amp; Principal Consultant, Travel &amp; Trade</div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio & Core Philosophy */}
          <div className="lg:col-span-7 space-y-6 text-left" data-reveal="slide-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
                Founder Background
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#18191b] font-['Poppins']">
                Athish Ravikanth
              </h2>
              <div className="orange-underline" />
            </div>

            <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-normal">
              I am the driving force behind <strong className="text-zinc-950 font-bold">Travel &amp; Trade</strong>, a seasoned professional with over a decade of hands-on experience in international commerce and agricultural commodity exports. Since 2016, I have helped enterprises establish and expand their footprints in high-growth overseas markets across Southeast Asia and the Middle East.
            </p>

            <p className="text-base text-zinc-600 leading-relaxed font-normal">
              My approach bridges grounded mandi floor reality with international trade mechanics. Rather than delivering advisory reports from the sidelines, I stay directly through execution &mdash; evaluating deal structures, verifying lab parameters, attending buyer negotiations, and seeing consignments safely onto vessels.
            </p>

            {/* Quote Block */}
            <div className="p-6 bg-orange-50/70 border-l-4 border-[#f97316] rounded-r-2xl space-y-2">
              <Quote className="text-[#f97316]" size={24} />
              <p className="text-lg font-bold text-zinc-900 font-['Poppins'] italic">
                &ldquo;The world of international trade is full of broker speculation and misconceptions. My mission is to replace that noise with verifiable mandi data, lab standards, and reliable logistics.&rdquo;
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-zinc-600 font-medium">
              <div className="flex items-center gap-2">
                <Globe2 size={16} className="text-[#f97316]" />
                <span>Decade+ in Global Markets (Since 2016)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span>APMC Mandis &bull; APEDA Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Ship size={16} className="text-blue-600" />
                <span>Nhava Sheva &amp; Mundra Ports</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-zinc-50 py-20 lg:py-24 border-t border-zinc-200/80">
        <div className="max-w-5xl mx-auto px-6 space-y-8 text-left">
          
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block">
              Execution Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#18191b] font-['Poppins']">
              Why Global Buyers &amp; Exporters Partner With Us
            </h2>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 text-center leading-relaxed max-w-3xl mx-auto font-normal">
            Whether structuring high-volume commodity contracts or entering a foreign market for the first time, our methodology removes speculation at every touchpoint.
          </p>

          {/* Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6" data-reveal-group>
            <div data-reveal-item className="bg-white p-7 rounded-2xl border border-zinc-200 shadow-2xs space-y-3">
              <div className="text-3xl font-black text-[#ea580c] font-['Poppins']">10+ Years</div>
              <h4 className="text-base font-bold text-zinc-900 font-['Poppins']">Hands-On Domain Record</h4>
              <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                Direct execution across primary APMC mandis, NABL testing labs, JNPT port customs, ocean carriers, and overseas buyer negotiations.
              </p>
            </div>

            <div data-reveal-item className="bg-white p-7 rounded-2xl border border-zinc-200 shadow-2xs space-y-3">
              <div className="text-3xl font-black text-[#ea580c] font-['Poppins']">7 Languages</div>
              <h4 className="text-base font-bold text-zinc-900 font-['Poppins']">Multilingual Research</h4>
              <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                Published trade intelligence across English, Thai, Vietnamese, Arabic, Russian, Spanish, and French for cross-border reach.
              </p>
            </div>

            <div data-reveal-item className="bg-white p-7 rounded-2xl border border-zinc-200 shadow-2xs space-y-3">
              <div className="text-3xl font-black text-[#ea580c] font-['Poppins']">₹150 Cr+</div>
              <h4 className="text-base font-bold text-zinc-900 font-['Poppins']">Revenue Generated</h4>
              <p className="text-xs text-zinc-600 leading-relaxed font-normal">
                Over 20+ multi-ton cross-border transactions closed, saving clients ₹4-5 Cr from predatory payment terms and broker markups.
              </p>
            </div>
          </div>

          <div className="pt-8 text-center">
            <a
              href="/contacts"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              <span>Schedule Trade Consultation With Athish</span>
              <ArrowRight size={14} />
            </a>
          </div>

        </div>
      </section>

    </div>
  );
};

