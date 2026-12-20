import React from 'react';
import { Users, BellRing, MessageCircle, FileText, BarChart3, Mail, ArrowUpRight, LayoutDashboard } from 'lucide-react';

export const CRM_URL = 'https://crm.travel-trade.co.in/';

const features = [
  { icon: Users, title: 'Leads in one place', text: 'Every buyer enquiry, from every channel, in one list.' },
  { icon: BellRing, title: 'Follow-up reminders', text: 'Never miss a callback or a pending sample again.' },
  { icon: MessageCircle, title: 'WhatsApp built in', text: 'Message buyers on WhatsApp straight from the lead.' },
  { icon: FileText, title: 'Quotations', text: 'Create and send export quotes in a few clicks.' },
  { icon: BarChart3, title: 'Team daily reports', text: 'See what your sales team did today, at a glance.' },
  { icon: Mail, title: 'Email campaigns', text: 'Reach importers with offers and price updates.' },
];

export const CrmSection: React.FC = () => {
  return (
    <section id="crm" className="py-16 sm:py-20 bg-[#fffaf5] border-y border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: pitch */}
          <div className="lg:col-span-5 space-y-5" data-reveal="slide-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-[#ea580c] text-xs font-bold uppercase tracking-wider">
              <LayoutDashboard size={13} />
              <span>Travel-Trade CRM</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18191b] font-['Poppins'] leading-tight">
              A CRM built for export &amp; trade sales teams
            </h2>

            <p className="text-base text-zinc-600 leading-relaxed max-w-lg">
              Manage leads, follow-ups, tasks, quotations and team reports in one place, made for
              how exporters and trading companies actually sell.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CRM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <span>Start free</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={CRM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-300 hover:border-zinc-900 text-zinc-800 text-sm font-semibold transition-colors"
              >
                Log in to CRM
              </a>
            </div>
          </div>

          {/* Right: feature grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" data-reveal="slide-left">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#f97316] flex items-center justify-center mb-3">
                  <Icon size={20} />
                </div>
                <h3 className="text-sm font-bold text-[#18191b] font-['Poppins']">{title}</h3>
                <p className="text-sm text-zinc-500 mt-1 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
