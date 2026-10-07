import React from 'react';
import { ArrowRight, Globe, ShieldCheck, Calendar } from 'lucide-react';

interface HeroProps {
  onAboutClick: () => void;
  onOpenQuoteModal: (commodity?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onAboutClick, onOpenQuoteModal }) => {
  return (
    <section id="hero-section" className="bg-white pt-10 pb-16 md:pt-16 md:pb-24 border-b border-zinc-100 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Personal Intro */}
          <div className="lg:col-span-6 space-y-5 text-left" data-reveal="slide-right">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/70 text-[#c2410c] text-xs font-bold tracking-wider uppercase animate-fade-in-up">
              <Globe size={13} className="text-[#f97316]" />
              <span>Global Agri Export &amp; Trade Desk</span>
            </div>

            <div className="text-sm font-bold text-zinc-500 tracking-wide animate-fade-in-up">
              Hi, I&apos;m
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-zinc-950 tracking-tight font-['Poppins'] leading-[1.08] animate-fade-in-up delay-100">
              Athish <span className="text-[#f97316]">Ravikanth</span>
            </h1>

            <div className="text-base sm:text-lg font-bold text-zinc-800 tracking-tight animate-fade-in-up delay-150">
              International Trade Consultant &amp; Agri Export Specialist
            </div>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal max-w-lg animate-fade-in-up delay-200">
              Founder of <strong className="text-zinc-900 font-semibold">Travel &amp; Trade</strong>. With over a decade of hands-on experience in global commerce since 2016, I help businesses navigate international markets, demystify trade barriers, and export premium agricultural commodities with confidence and price transparency.
            </p>

            {/* Action Buttons: Explore Trade Solutions and Book Consultation */}
            <div className="flex flex-wrap items-center gap-4 pt-3 animate-fade-in-up delay-300">
              <button
                onClick={() => {
                  const el = document.getElementById('work-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  else onOpenQuoteModal('Agri Commodities');
                }}
                className="px-6 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 group cursor-pointer"
              >
                <span>Explore Trade Solutions</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  if (onOpenQuoteModal) onOpenQuoteModal('1-on-1 Consultation');
                }}
                className="px-6 py-3 rounded-xl bg-white hover:bg-zinc-50 text-zinc-800 font-bold text-xs tracking-wider border border-zinc-200 hover:border-zinc-300 transition-all duration-300 shadow-2xs hover:shadow-xs flex items-center gap-2 active:scale-95 cursor-pointer group"
              >
                <span>Book Consultation</span>
                <Calendar size={14} className="text-[#f97316] group-hover:scale-110 transition-transform" />
              </button>
            </div>

          </div>

          {/* Right Column: Graphic Illustration with Floating Credential Badges */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-center relative" data-reveal="slide-left">
            <div className="relative w-full max-w-md sm:max-w-lg flex items-center justify-center">
              
              {/* Warm Ambient Glow behind the graphic with subtle parallax */}
              <div 
                data-parallax
                data-parallax-speed="0.25"
                className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-orange-200/50 via-amber-100/30 to-transparent blur-3xl pointer-events-none -z-10" 
              />

              {/* Graphic Illustration Container */}
              <div className="relative w-full flex items-center justify-center p-2 sm:p-4">
                <img
                  src="/hero_illustration.jpg"
                  alt="Athish Ravikanth - International Trade & Export Specialist"
                  className="w-full max-w-sm sm:max-w-md h-auto object-contain select-none transition-transform duration-500 hover:scale-[1.02]"
                />

                {/* Floating Verified Badge 1: Top Left */}
                <div className="absolute top-4 -left-2 sm:-left-4 bg-white/95 backdrop-blur-md border border-zinc-200/90 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5 transition-transform hover:-translate-y-0.5">
                  <span className="w-8 h-8 rounded-xl bg-orange-100 text-[#f97316] flex items-center justify-center shrink-0">
                    <Globe size={18} />
                  </span>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Global Reach</div>
                    <div className="text-xs font-bold text-zinc-900">50+ Global Ports</div>
                  </div>
                </div>

                {/* Floating Verified Badge 2: Bottom Right */}
                <div className="absolute bottom-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md border border-zinc-200/90 rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2.5 transition-transform hover:-translate-y-0.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <ShieldCheck size={18} />
                  </span>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">Mandi Procurement</div>
                    <div className="text-xs font-bold text-zinc-900">100% Direct &amp; Tested</div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
export default Hero;
