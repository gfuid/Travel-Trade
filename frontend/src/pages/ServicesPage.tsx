import React from 'react';
import { Calendar, CheckCircle2, Globe, Users, Briefcase, TrendingUp, ShieldCheck, Truck, Scale, Megaphone, GraduationCap, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';

const servicesList = [
  {
    num: 1,
    title: 'Your representation in Foreign Countries',
    desc: "Act as the local representative for your client's company. Engage with local stakeholders, build relationships, and represent the client's interests.",
    icon: Globe,
    color: '#f97316'
  },
  {
    num: 2,
    title: 'Meeting Foreign Clients & Closing Business Deals',
    desc: 'Arrange and attend meetings with potential clients and partners. Negotiate terms and close business deals on behalf of your clients.',
    icon: Users,
    color: '#ff9d72'
  },
  {
    num: 3,
    title: 'Representation at International Exhibitions',
    desc: 'Represent clients at international trade shows and exhibitions. Manage exhibition booths, network with potential clients, and gather market intelligence.',
    icon: Briefcase,
    color: '#ffd66b'
  },
  {
    num: 4,
    title: 'Market Research & Analysis',
    desc: 'Conduct detailed market research to identify potential markets and opportunities. Analyze competitive landscapes and market trends. Provide comprehensive market entry feasibility reports.',
    icon: TrendingUp,
    color: '#ef4f4f'
  },
  {
    num: 5,
    title: 'Export Strategy Development',
    desc: 'Develop customized export strategies tailored to each client\'s needs. Identify optimal markets for product entry. Advise on pricing, distribution channels, and promotional strategies.',
    icon: Scale,
    color: '#f97316'
  },
  {
    num: 6,
    title: 'Import/Export Compliance',
    desc: 'Ensure compliance with international trade regulations and standards. Handle all necessary documentation and paperwork. Advise on tariffs, duties, and trade agreements.',
    icon: ShieldCheck,
    color: '#ff9d72'
  },
  {
    num: 7,
    title: 'Supplier & Buyer Sourcing',
    desc: 'Identify and evaluate potential suppliers and buyers. Negotiate terms and contracts with international partners. Establish reliable and cost-effective supply chains.',
    icon: CheckCircle2,
    color: '#ffd66b'
  },
  {
    num: 8,
    title: 'Logistics & Shipping Management',
    desc: 'Coordinate shipping and logistics for import/export activities. Optimize supply chain processes to reduce costs and improve efficiency. Manage relationships with freight forwarders.',
    icon: Truck,
    color: '#ef4f4f'
  },
  {
    num: 9,
    title: 'Risk Management',
    desc: 'Assess and mitigate risks associated with international trade. Develop contingency plans for potential disruptions. Provide insurance and financial protection advice.',
    icon: ShieldCheck,
    color: '#f97316'
  },
  {
    num: 10,
    title: 'Product Launch & Marketing',
    desc: 'Plan and execute product launches in international markets. Develop and implement marketing strategies tailored to target audiences. Manage online and offline promotional activities.',
    icon: Megaphone,
    color: '#ff9d72'
  },
  {
    num: 11,
    title: 'Consultancy & Training',
    desc: 'Offer consultancy services on various aspects of international trade. Conduct training sessions and workshops for clients’ staff. Provide ongoing support and advice.',
    icon: GraduationCap,
    color: '#ffd66b'
  }
];

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen font-['DM_Sans']">
      
      {/* Hero Header */}
      <section className="pt-20 pb-14 text-center px-6 max-w-4xl mx-auto" data-reveal="fade-up">
        <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-2">
          Advisory &amp; Execution
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#18191b] tracking-tight font-['Poppins'] mb-5">
          International Trade &amp; Export Services
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed font-normal max-w-2xl mx-auto">
          From boots-on-the-ground foreign representation and overseas deal closing to APMC mandi procurement and container shipping compliance.
        </p>
      </section>

      {/* Warm Orange / Cream Banner */}
      <section className="bg-orange-50/80 py-14 px-6 border-y border-orange-200/60" data-reveal="scale">
        <div className="max-w-4xl mx-auto space-y-5 text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 font-['Poppins'] leading-snug">
            Let&apos;s take the first step towards your global expansion.
          </h2>
          <p className="text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
            Export systems can be structured for businesses of all stages. We evaluate your current readiness, identify high-demand buyer markets, remove compliance bottlenecks, and scale your cross-border sales safely.
          </p>

          <div className="pt-2">
            <a
              href="/contacts"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-sm hover:shadow-md active:scale-95 cursor-pointer"
            >
              <Calendar size={15} />
              <span>Schedule Trade Consultation</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Intro Note */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-6 text-left">
        <div className="text-xs text-zinc-500 italic">
          Every client engagement is tailored to specific commodity categories, port logistics, and target country trade regulations. Explore our core service capabilities below:
        </div>
      </section>

      {/* Services Cards Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7" data-reveal-group>
          {servicesList.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.num}
                data-reveal-item
                className="bg-white p-7 sm:p-8 rounded-2xl border border-zinc-200/90 hover:border-orange-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-zinc-300 font-['Poppins']">
                      #{String(service.num).padStart(2, '0')}
                    </span>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-xs"
                      style={{ backgroundColor: '#f97316' }}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#18191b] mb-2 font-['Poppins'] leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-zinc-100 flex items-center justify-between">
                  <a
                    href="/contacts"
                    className="text-xs font-bold text-[#f97316] hover:text-[#ea580c] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inquire this capability</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#18191b] text-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Poppins'] tracking-tight">
            Ready to expand your global trade footprint?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto font-normal">
            Connect directly with Athish Ravikanth to evaluate your commodity margins, target export markets, and compliance roadmap.
          </p>
          <div className="pt-2">
            <a
              href="/contacts"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              <span>Connect With Trade Desk</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

