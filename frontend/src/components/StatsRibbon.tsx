import React from 'react';
import { TrendingUp, Globe2, ShieldCheck, Ship } from 'lucide-react';

export const StatsRibbon: React.FC = () => {
  const stats = [
    {
      number: '₹150 Cr+',
      label: 'EXPORT REVENUE GENERATED',
      icon: TrendingUp
    },
    {
      number: '20+',
      label: 'CROSS-BORDER DEALS CLOSED',
      icon: ShieldCheck
    },
    {
      number: '15+',
      label: 'DESTINATION COUNTRIES',
      icon: Globe2
    },
    {
      number: '10+ Years',
      label: 'IN GLOBAL COMMERCE (SINCE 2016)',
      icon: Ship
    }
  ];

  return (
    <section className="bg-[#18191b] text-white py-8 border-y border-zinc-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 items-center justify-between"
          data-reveal-group
        >
          {stats.map((s, idx) => {
            const IconComp = s.icon;
            return (
              <div
                key={idx}
                data-reveal-item
                className="flex items-center justify-center gap-3 text-left group"
              >
                <div className="text-[#f97316] group-hover:scale-110 transition-transform shrink-0">
                  <IconComp size={22} strokeWidth={2} />
                </div>

                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black tracking-tight font-['Poppins'] text-white">
                    {s.number}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                    {s.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

