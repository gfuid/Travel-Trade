import React from 'react';
import { Sparkles, ShieldCheck, Ship, TrendingUp, Scale, FlaskConical, ShieldAlert, Users, Globe2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const skills = [
    {
      name: 'Mandi Procurement',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
          <Sparkles size={20} />
        </div>
      )
    },
    {
      name: 'APEDA & Compliance',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <ShieldCheck size={20} />
        </div>
      )
    },
    {
      name: 'Port & Logistics',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
          <Ship size={20} />
        </div>
      )
    },
    {
      name: 'Market Intelligence',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#f97316] flex items-center justify-center">
          <TrendingUp size={20} />
        </div>
      )
    },
    {
      name: 'Incoterms & Contracts',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
          <Scale size={20} />
        </div>
      )
    },
    {
      name: 'Lab Purity Testing',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
          <FlaskConical size={20} />
        </div>
      )
    },
    {
      name: 'Risk Mitigation',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
          <ShieldAlert size={20} />
        </div>
      )
    },
    {
      name: 'Buyer Due Diligence',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
          <Users size={20} />
        </div>
      )
    },
    {
      name: 'Tariff Advisory',
      icon: (
        <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center">
          <Globe2 size={20} />
        </div>
      )
    }
  ];

  return (
    <section id="skills-section" className="py-16 md:py-20 bg-white border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-left">
        
        {/* Section Heading with Orange Curved Underline */}
        <div data-reveal="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
            Core Competencies
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
            Trade Expertise &amp; Capabilities
          </h2>
          <div className="orange-underline" />
        </div>

        {/* 9 Squircles Row matching reference */}
        <div 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-3.5"
          data-reveal-group
        >
          {skills.map((skill, idx) => (
            <div
              key={idx}
              data-reveal-item
              className="squircle-card p-3.5 sm:p-4 flex flex-col items-center justify-center text-center space-y-2 cursor-default group hover:border-orange-200 transition-all duration-200"
            >
              <div className="h-9 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                {skill.icon}
              </div>
              <span className="text-[11px] font-bold text-zinc-800 group-hover:text-[#f97316] transition-colors leading-tight">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

