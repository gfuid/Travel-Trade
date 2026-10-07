import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Search, 
  Package, 
  Ship, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface SubRole {
  role: string;
  period: string;
  highlights: string[];
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  logo: string;
  isCurrent?: boolean;
  featured?: boolean;
  summary?: string;
  stats?: { label: string; value: string }[];
  subRoles?: SubRole[];
  skills: string[];
  linkedinUrl?: string;
}

export const ExperienceAndProcessSection: React.FC = () => {
  const [showEarlierExp, setShowEarlierExp] = useState(false);

  const primaryExperiences: ExperienceItem[] = [
    {
      id: 'travel-and-trade',
      role: 'CEO & Export Revenue Strategist',
      company: 'Travel and Trade',
      type: 'Full-time',
      period: 'Mar 2020 - Present · 6 yrs',
      location: 'Bengaluru South, Karnataka, India · On-site',
      logo: '/logos/travel_and_trade.png',
      isCurrent: true,
      featured: true,
      summary: "I build export sales systems for Indian agri, feed and food product companies and work alongside their teams to close deals in Southeast Asia and the Middle East. Unlike traditional consultants, I don't deliver reports and disappear. I stay through execution — training teams, attending buyer meetings, reviewing deal structures, and supporting first closures. Currently working with 4 active clients across spices, agri and feed commodities.",
      stats: [
        { label: 'Export Revenue Generated', value: '₹150 Cr+' },
        { label: 'Cross-Border Deals Closed', value: '20+' },
        { label: 'Saved From Bad Payment Terms', value: '₹4–5 Cr' }
      ],
      skills: [
        'Export Revenue Systems',
        'Market Research',
        'Southeast Asia & Middle East',
        'Agri & Feed Commodities',
        'Deal Structuring',
        'Buyer Negotiations'
      ],
      linkedinUrl: 'https://www.linkedin.com/company/71326644/'
    },
    {
      id: 'sprig-electronics',
      role: 'Senior Manager Export',
      company: 'Sprig Electronics',
      type: 'Full-time',
      period: 'Mar 2024 - Aug 2024 · 6 mos',
      location: 'Bengaluru, Karnataka, India · On-site',
      logo: '/logos/sprig.png',
      summary: 'Directed international consumer electronics export operations, distributor partner acquisition, overseas channel strategy, and cross-border trade compliance.',
      skills: ['Global Distribution', 'Export Operations', 'Channel Strategy', 'Market Expansion'],
      linkedinUrl: 'https://www.linkedin.com/company/13188471/'
    },
    {
      id: 'quessentials',
      role: 'Export Manager',
      company: 'Quessentials Private Limited',
      type: 'Full-time',
      period: 'May 2023 - Jan 2024 · 9 mos',
      location: 'Bangalore Urban, Karnataka, India · On-site',
      logo: '/logos/quessentials.png',
      summary: 'Spearheaded international market development, overseas buyer pitching, FMCG product assortment, export supply chain workflows, and trade negotiations.',
      skills: ['FMCG Exports', 'Overseas Buyer Pitching', 'Presentation Skills', 'Supply Chain'],
      linkedinUrl: 'https://www.linkedin.com/company/90540332/'
    },
    {
      id: 'sbl',
      role: 'Export Manager & Export Sales Manager',
      company: 'SBL',
      type: 'Full-time · 2 yrs 2 mos',
      period: 'Mar 2021 - Apr 2023',
      location: 'Bengaluru, Karnataka, India',
      logo: '/logos/sbl.png',
      subRoles: [
        {
          role: 'Export Manager',
          period: 'Mar 2022 - Apr 2023 · 1 yr 2 mos · On-site',
          highlights: [
            'Developed and executed revenue-driven export sales strategies to consistently meet overseas targets.',
            'Led, coached, and managed an international team of export sales professionals.',
            'Coordinated import procurement, logistics partners, and timely global port dispatches.',
            'Planned and organized international business trips and buyer delegation meetings.'
          ]
        },
        {
          role: 'Export Sales Manager',
          period: 'Mar 2021 - Mar 2022 · 1 yr 1 mo',
          highlights: [
            'Implemented ambitious budget-linked mid/long-term trade plans and promotional activities.',
            'Coordinated with Freight Forwarders and Custom House Agents (CHA) to fulfil logistics requirements.',
            'Identified and onboarded new overseas channel partners and analyzed commodity trends.'
          ]
        }
      ],
      skills: ['Export Sales Leadership', 'CRM & Forecasting', 'CHA & Freight Forwarding', 'International Client Missions'],
      linkedinUrl: 'https://www.linkedin.com/company/287383/'
    },
    {
      id: 'vaatika-spices',
      role: 'Export Sales Manager',
      company: 'Vaatika Spices LLP',
      type: 'Full-time',
      period: 'Feb 2016 - Apr 2020 · 4 yrs 3 mos',
      location: 'Bengaluru, Karnataka, India · On-site',
      logo: '/logos/vaatika.png',
      summary: 'Managed complete sales, merchandising, product assortment, pricing strategy, demand forecasting, and profit margins. Oversaw procurement, export, import, stock and trading of agricultural products including Split Cassia Cinnamon, Star Anise, Vacuum Dried Fruits (Mango, Lychee, Papaya), Tapioca Starch, Cumin seeds, and Raisins across Vietnam, Malaysia, Thailand, and China.',
      skills: ['Spices & Agri Trading', 'Vietnam & ASEAN Markets', 'Demand Forecasting', 'CHA Coordination', 'Pricing Strategy'],
      linkedinUrl: 'https://www.linkedin.com/company/13287194/'
    }
  ];

  const earlierExperiences = [
    {
      role: 'Business Development Manager',
      company: 'Ideas2ipr Consultants LLP',
      period: 'Mar 2011 - Apr 2015 · 4 yrs 2 mos',
      location: 'Bangalore, India',
      logo: '/logos/ideas2ipr.png',
      summary: 'Delivered complete IPR solutions across Patents, Trademarks, Copyrights, Industrial designs, and Geographical Indications (GI tags). Collaborated with in-house professionals and outside consultants to generate enforceable IP assets.',
      skills: ['Intellectual Property (IPR)', 'Patents & Trademarks', 'Business Development']
    },
    {
      role: 'Associate Legal Assurance Manager',
      company: 'Makhija & Associates',
      period: 'Jun 2004 - Jan 2010 · 5 yrs 8 mos',
      location: 'Bangalore, India · On-site',
      logo: '/logos/makhija.png',
      summary: 'Overall in-charge of business activities, building and training new teams, designing business modules, incentives, targets, and coordinating with trademark agents and key enterprise clients.',
      skills: ['Legal Operations', 'Trademark Advisory', 'Team Building & Training']
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Mandi Discovery',
      desc: 'Direct APMC lot bidding with zero broker markup.',
      icon: Search
    },
    {
      number: '02',
      title: 'Lab Purity Testing',
      desc: 'NABL testing for moisture, purity & APEDA norms.',
      icon: ShieldCheck
    },
    {
      number: '03',
      title: 'Hermetic Packaging',
      desc: 'Vacuum-sealed food-grade packaging & batch codes.',
      icon: Package
    },
    {
      number: '04',
      title: 'Port Clearance',
      desc: 'Nhava Sheva/Mundra stuffing & phytosanitary release.',
      icon: Ship
    },
    {
      number: '05',
      title: 'Global Delivery',
      desc: 'Full documentation dispatch & port release at 50+ ports.',
      icon: CheckCircle2
    }
  ];

  return (
    <div className="bg-white">
      {/* SECTION 1: WORK EXPERIENCE & LEADERSHIP */}
      <section id="experience-section" className="py-20 md:py-24 border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-left">
          
          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
                Professional Track Record
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
                Work Experience &amp; Leadership
              </h2>
              <div className="orange-underline" />
            </div>
            
            <p className="text-xs sm:text-sm text-zinc-600 max-w-md">
              Over 20 years of hands-on expertise building export sales systems, navigating cross-border trade, and executing multi-crore commodity deals.
            </p>
          </div>

          {/* FLAGSHIP ROLE: Travel and Trade (Featured Card) */}
          {primaryExperiences.filter(e => e.featured).map((exp) => (
            <div 
              key={exp.id}
              data-reveal="scale"
              className="relative rounded-3xl border-2 border-orange-200/80 bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30 p-6 sm:p-8 md:p-10 shadow-lg shadow-orange-500/5 group transition-all duration-300 hover:border-orange-300"
            >
              {/* Top Row: Company Logo + Role Title + Dates */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-orange-100">
                <div className="flex items-start gap-4 sm:gap-5">
                  {/* Company Logo with Crisp White Backing */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-orange-200/80 shadow-xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <img 
                      src={exp.logo} 
                      alt={`${exp.company} Logo`}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/logo.png';
                      }}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl sm:text-2xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
                        {exp.role}
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100 text-[#c2410c] text-[11px] font-bold uppercase tracking-wider">
                        <Sparkles size={11} className="text-[#f97316]" />
                        Current Practice
                      </span>
                    </div>

                    <div className="text-sm sm:text-base font-bold text-zinc-800 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{exp.company}</span>
                      <span className="text-zinc-300">•</span>
                      <span className="text-xs font-semibold text-zinc-500">{exp.type}</span>
                      {exp.linkedinUrl && (
                        <a 
                          href={exp.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#f97316] hover:text-[#ea580c] font-semibold ml-1"
                        >
                          <span>LinkedIn</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 pt-0.5">
                      <span className="flex items-center gap-1 font-semibold text-[#f97316]">
                        <Calendar size={13} />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-zinc-600">
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Narrative */}
              <div className="py-5 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                {exp.summary}
              </div>

              {/* 3 Results & Impact Metrics */}
              {exp.stats && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 pb-6">
                  {exp.stats.map((stat, i) => (
                    <div 
                      key={i}
                      className="p-4 rounded-2xl bg-white border border-orange-100 shadow-2xs hover:shadow-xs transition-shadow"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-[#f97316] font-['Poppins'] tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs font-bold text-zinc-700 mt-1 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-orange-100">
                <span className="text-xs font-bold text-zinc-500 mr-1 uppercase tracking-wider">
                  Core Competencies:
                </span>
                {exp.skills.map((skill, i) => (
                  <span 
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-orange-100/70 border border-orange-200/60 text-[#c2410c] text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* TIMELINE OF CORPORATE EXPORT LEADERSHIP ROLES */}
          <div className="space-y-6 pt-4">
            <div className="text-sm font-bold uppercase tracking-wider text-zinc-500">
              Corporate Trade &amp; Export Management Track Record
            </div>

            <div className="grid grid-cols-1 gap-6" data-reveal-group>
              {primaryExperiences.filter(e => !e.featured).map((exp) => (
                <div 
                  key={exp.id}
                  data-reveal-item
                  className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 hover:border-zinc-300 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Company Logo */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white p-2 border border-zinc-200 shadow-2xs flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <img 
                          src={exp.logo} 
                          alt={`${exp.company} Logo`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/logo.png';
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-bold text-zinc-950 font-['Poppins']">
                          {exp.role}
                        </h4>
                        
                        <div className="text-xs sm:text-sm font-semibold text-zinc-700 flex flex-wrap items-center gap-x-2">
                          <span className="font-bold text-zinc-900">{exp.company}</span>
                          <span className="text-zinc-300">•</span>
                          <span className="text-zinc-500">{exp.type}</span>
                          {exp.linkedinUrl && (
                            <a 
                              href={exp.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#f97316] hover:text-[#ea580c] inline-flex items-center gap-0.5 text-xs font-semibold ml-1"
                            >
                              <span>LinkedIn</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 pt-0.5">
                          <span className="font-semibold text-[#f97316] flex items-center gap-1">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1 text-zinc-500">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary (if single role) */}
                  {exp.summary && (
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal mt-4 pl-0 sm:pl-18">
                      {exp.summary}
                    </p>
                  )}

                  {/* Sub-Roles (like SBL multi-position progression) */}
                  {exp.subRoles && (
                    <div className="mt-5 pl-0 sm:pl-18 space-y-4 relative border-l-2 border-zinc-100 ml-2 sm:ml-6 pl-4 sm:pl-6">
                      {exp.subRoles.map((sub, sIdx) => (
                        <div key={sIdx} className="space-y-1.5 relative">
                          <span className="absolute -left-[21px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#f97316] border-2 border-white ring-2 ring-orange-100" />
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h5 className="text-sm font-bold text-zinc-900">
                              {sub.role}
                            </h5>
                            <span className="text-xs text-[#f97316] font-semibold">
                              {sub.period}
                            </span>
                          </div>
                          <ul className="space-y-1 pt-1">
                            {sub.highlights.map((h, hIdx) => (
                              <li key={hIdx} className="text-xs text-zinc-600 flex items-start gap-2">
                                <span className="text-[#f97316] font-bold mt-0.5">•</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Skills Chips */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-zinc-100 pl-0 sm:pl-18">
                    {exp.skills.map((s, i) => (
                      <span 
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 text-[11px] font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* EARLIER STRATEGIC & LEGAL CAREER (2004 - 2015) EXPANDABLE ACCORDION */}
          <div className="pt-2">
            <button
              onClick={() => setShowEarlierExp(!showEarlierExp)}
              className="w-full py-3.5 px-5 rounded-2xl border border-zinc-200 hover:border-zinc-300 bg-zinc-50/80 hover:bg-zinc-100/70 transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Building2 size={18} className="text-[#f97316]" />
                <span className="text-xs sm:text-sm font-bold text-zinc-800">
                  {showEarlierExp ? 'Hide Earlier Career Foundation (2004 – 2015)' : 'View Earlier Career Foundation in IP & Commercial Law (2004 – 2015)'}
                </span>
                <span className="text-xs text-zinc-500 hidden sm:inline">
                  (Ideas2ipr Consultants LLP &amp; Makhija &amp; Associates)
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#f97316]">
                <span>{showEarlierExp ? 'Less' : 'Expand'}</span>
                {showEarlierExp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
            </button>

            {showEarlierExp && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 animate-fade-in-up">
                {earlierExperiences.map((earlier, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-zinc-200 bg-white space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl bg-zinc-50 border border-zinc-200 p-1 flex items-center justify-center shrink-0">
                        <img 
                          src={earlier.logo} 
                          alt={earlier.company} 
                          className="w-full h-full object-contain rounded-lg"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/logo.png';
                          }}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-bold text-zinc-950 font-['Poppins']">
                          {earlier.role}
                        </h4>
                        <div className="text-xs font-semibold text-zinc-700">
                          {earlier.company}
                        </div>
                        <div className="text-[11px] font-semibold text-[#f97316]">
                          {earlier.period} • {earlier.location}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      {earlier.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {earlier.skills.map((s, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-zinc-100 text-zinc-600 font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* SECTION 2: ATHISH'S 5-STEP EXPORT PROCESS */}
      <section id="process-section" className="py-20 md:py-24 border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 text-left">
          
          {/* Heading with Orange Underline */}
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
              Execution Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 font-['Poppins'] tracking-tight">
              5-Step Export Journey
            </h2>
            <div className="orange-underline" />
          </div>

          {/* 5 Steps connected with dashed lines */}
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative"
            data-reveal-group
          >
            {processSteps.map((step, idx) => {
              const IconComp = step.icon;
              return (
                <div 
                  key={step.number} 
                  data-reveal-item
                  className="relative flex flex-col items-center text-center space-y-3 group"
                >
                  
                  {/* Step Icon Container */}
                  <div className="relative w-full flex items-center justify-center">
                    {/* Connector Line to Next Step */}
                    {idx < 4 && (
                      <div className="hidden lg:block absolute left-1/2 right-[-50%] top-1/2 -translate-y-1/2 h-[1px] border-t border-dashed border-orange-200 -z-0" />
                    )}

                    {/* Circular Icon with Warm Hover */}
                    <div className="w-14 h-14 rounded-full bg-white border border-orange-100 flex items-center justify-center text-zinc-800 group-hover:scale-110 group-hover:border-[#f97316] group-hover:text-[#f97316] transition-all duration-300 shadow-2xs relative z-10">
                      <IconComp size={20} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Step Number in Orange */}
                  <div className="text-xs font-bold text-[#f97316] font-mono">
                    {step.number}
                  </div>

                  {/* Step Title */}
                  <h3 className="text-sm font-bold text-zinc-900 font-['Poppins']">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-xs text-zinc-500 leading-relaxed font-normal max-w-[180px]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};


