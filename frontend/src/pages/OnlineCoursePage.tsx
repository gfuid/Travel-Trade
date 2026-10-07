import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { storageService } from '../services/storageService';

interface CourseModule {
  num: number;
  title: string;
  subtitle: string;
  desc: string;
  points: string[];
  batch: string;
  fees: string;
  bgColor: string;
  textColor: string;
  btnBg: string;
  btnText: string;
  isFree?: boolean;
}

const modules: CourseModule[] = [
  // Row 1
  {
    num: 1,
    title: 'Kickstart Your Export Journey: Free Intro to Global Success',
    subtitle: 'Discover Why Exports Matter and Unlock Your Business’s Potential',
    desc: 'Join our free webinar to learn the basics of exporting, identify your first export idea, and get a personalized readiness checklist. No prior knowledge needed!',
    points: [
      'Understand what exporting is and its game-changing benefits.',
      'Brainstorm a product with global appeal in a guided workshop.',
      'Take home a free Export Readiness Checklist to start your journey.'
    ],
    batch: 'Every Saturday 11:00 AM IST (Live)',
    fees: 'FREE',
    bgColor: '#FFF574',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff',
    isFree: true
  },
  {
    num: 2,
    title: 'Find Your Perfect Market: Unlock Global Opportunities',
    subtitle: 'Master Simple Market Research to Pick Winning Export Countries',
    desc: 'Dive into Class 2 to learn how to spot high-potential export markets with beginner-friendly tools and strategies. Start building your global strategy today!',
    points: [
      'Discover free tools to research demand.',
      'Learn to evaluate countries for profit and ease of entry.'
    ],
    batch: '18th October 2026',
    fees: 'Just ₹1,000',
    bgColor: '#3070a8',
    textColor: '#ffffff',
    btnBg: '#ffffff',
    btnText: '#1a1a1a'
  },

  // Row 2
  {
    num: 3,
    title: 'Prepare Your Product for the World Stage',
    subtitle: 'Learn to Select and Adapt Products for Global Success',
    desc: 'Join Class 3 to discover how to choose export-ready products and meet international standards with ease. Perfect for beginners ready to go global!',
    points: [
      'Find the right product using simple HS code classification.',
      'Adapt packaging and labeling for foreign markets.'
    ],
    batch: '25th October 2026',
    fees: 'Just ₹1,000',
    bgColor: '#fcf8dd',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff'
  },
  {
    num: 4,
    title: 'Master Shipping with Confidence: Incoterms Demystified',
    subtitle: 'Navigate Logistics and Costs Like a Pro',
    desc: 'Join Class 4 to learn Incoterms from scratch and understand shipping basics to launch your exports smoothly. Perfect for beginners!',
    points: [
      'Decode Incoterms (FOB, CIF, EXW) for smart decision-making.',
      'Explore shipping options and cost calculations made simple.'
    ],
    batch: '1st November 2026',
    fees: 'Just ₹1,000',
    bgColor: '#f7f7f7',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff'
  },

  // Row 3
  {
    num: 5,
    title: 'Secure Your Profits: Master Export Payments',
    subtitle: 'Learn Safe Payment Methods and Risk Protection',
    desc: 'Join Class 5 to understand payment terms and finance options, ensuring your exports are profitable and secure. Perfect for beginners!',
    points: [
      'Explore payment methods like Letters of Credit made simple.',
      'Learn to protect against currency risks and fraud.'
    ],
    batch: '8th November 2026',
    fees: 'Just ₹1,000',
    bgColor: '#689b8a',
    textColor: '#ffffff',
    btnBg: '#ffffff',
    btnText: '#1a1a1a'
  },
  {
    num: 6,
    title: 'Conquer Export Paperwork with Ease',
    subtitle: 'Master Documentation and Procedures for Smooth Exports',
    desc: 'Join Class 6 to simplify export documentation and procedures, ensuring your shipments sail through customs. Perfect for beginners!',
    points: [
      'Learn key documents: invoices, packing lists, and more.',
      'Navigate customs and registrations with confidence.'
    ],
    batch: '15th November 2026',
    fees: 'Just ₹1,000',
    bgColor: '#ece7dc',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff'
  },

  // Row 4
  {
    num: 7,
    title: 'Seal the Deal: Legal Know-How for Exports',
    subtitle: 'Master Contracts and IP Protection with Confidence',
    desc: 'Join Class 7 to learn the essentials of export contracts and intellectual property, ensuring your business is protected globally. Perfect for beginners!',
    points: [
      'Craft simple, secure export contracts with key clauses.',
      'Protect your brand with trademark basics abroad.'
    ],
    batch: '22nd November 2026',
    fees: 'Just ₹1,000',
    bgColor: '#fcf8dd',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff'
  },
  {
    num: 8,
    title: 'Win Global Buyers: Marketing That Works',
    subtitle: 'Boost Your Export Sales with Smart Strategies',
    desc: 'Join Class 8 to learn beginner-friendly marketing and sales tactics to attract international buyers and grow your business. Start selling globally!',
    points: [
      'Harness LinkedIn and trade portals for lead generation.',
      'Craft winning sales pitches tailored to global markets.'
    ],
    batch: '29th November 2026',
    fees: 'Just ₹1,000',
    bgColor: '#3e3f29',
    textColor: '#ffffff',
    btnBg: '#ffffff',
    btnText: '#1a1a1a'
  },

  // Row 5
  {
    num: 9,
    title: 'Safeguard Your Exports: Master Risk Management',
    subtitle: 'Protect Your Business with Smart Strategies',
    desc: 'Join Class 9 to learn how to handle risks in exporting, from shipping delays to market shifts. Build confidence with beginner-friendly tools!',
    points: [
      'Identify key risks: political, commercial, and transport.',
      'Secure your exports with insurance and contingency plans.'
    ],
    batch: '6th December 2026',
    fees: 'Just ₹1,000',
    bgColor: '#4a8292',
    textColor: '#ffffff',
    btnBg: '#ffffff',
    btnText: '#1a1a1a'
  },
  {
    num: 10,
    title: 'Scale Your Exports: Build a Global Empire',
    subtitle: 'Launch and Grow Your Export Business with Confidence',
    desc: 'Join Class 10 to learn how to scale your exports and plan for long-term success. Present your export plan and take the next step!',
    points: [
      'Discover strategies to expand into multiple markets.',
      'Leverage incentives like export subsidies for growth.'
    ],
    batch: '13th December 2026',
    fees: 'Just ₹1,000',
    bgColor: '#ece7dc',
    textColor: '#1a1a1a',
    btnBg: '#18181a',
    btnText: '#ffffff'
  }
];

export const OnlineCoursePage: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<CourseModule | null>(null);
  const [regForm, setRegForm] = useState({ name: '', email: '', phone: '', company: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.email || !regForm.name || !selectedModule) return;

    storageService.addInquiry({
      name: regForm.name,
      email: regForm.email,
      phone: regForm.phone,
      subject: `Course Registration: Class ${selectedModule.num} - ${selectedModule.title}`,
      message: `Course Enrollment Request for Class ${selectedModule.num}. Company: ${regForm.company || 'N/A'}. Batch: ${selectedModule.batch}. Fee: ${selectedModule.fees}.`
    });

    setSubmitted(true);
  };

  return (
    <div className="bg-[#fcf7f4] min-h-screen font-['DM_Sans'] pb-28">
      
      {/* Exact Header matching Screenshot */}
      <section className="pt-20 pb-12 text-center px-6 max-w-4xl mx-auto" data-reveal="fade-up">
        <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#18181a] tracking-tight font-['Poppins'] leading-[1.15] mb-6">
          Export Success:<br />
          10-Module<br />
          Beginner Course
        </h1>

        <p className="text-sm sm:text-base text-zinc-700 max-w-xl mx-auto leading-relaxed mb-3">
          Master exporting with our 10-module course! Perfect for beginners, it covers market research to global scaling.
        </p>

        <p className="text-xs sm:text-sm font-semibold text-zinc-800">
          Join our free intro webinar and start today!
        </p>
      </section>

      {/* Exact 2-Column Grid matching Screenshot */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8" data-reveal-group>
          {modules.map((m) => (
            <div
              key={m.num}
              data-reveal-item
              style={{ backgroundColor: m.bgColor, color: m.textColor }}
              className="p-8 sm:p-10 flex flex-col justify-between shadow-2xs hover:shadow-lg transition-all duration-200 min-h-[460px] border border-black/5"
            >
              <div>
                {/* Header Row: Big Number + Main Title */}
                <div className="flex items-start gap-5 mb-5 pb-4 border-b border-current/15">
                  <span className="text-3xl sm:text-4xl font-black font-['Poppins'] leading-none shrink-0 opacity-90">
                    {m.num}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold font-['Poppins'] leading-snug">
                    {m.title}
                  </h2>
                </div>

                {/* Subtitle */}
                <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-wider mb-3 opacity-90 leading-tight">
                  {m.subtitle}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm leading-relaxed mb-4 opacity-85 font-normal">
                  {m.desc}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-1.5 mb-6 text-xs sm:text-[13px] opacity-90 pl-1">
                  {m.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="opacity-70 mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Meta & Button */}
              <div className="pt-4 border-t border-current/15 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium opacity-90">
                  <span>Next Batch: <strong>{m.batch}</strong></span>
                  <span>💰 Fees: <strong>{m.fees}</strong></span>
                </div>

                <div className="pt-1 text-center">
                  <button
                    onClick={() => {
                      setSelectedModule(m);
                      setSubmitted(false);
                    }}
                    style={{ backgroundColor: m.btnBg, color: m.btnText }}
                    className="w-full sm:w-auto px-8 py-2.5 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-90 shadow-xs"
                  >
                    {m.isFree ? 'Register Free Now' : 'Register Now'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Modal */}
      {selectedModule && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm p-3 sm:p-6 flex justify-center items-start sm:items-center"
          onClick={() => setSelectedModule(null)}
        >
          <div 
            className="relative w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-zinc-200 overflow-hidden flex flex-col my-auto max-h-[92dvh] sm:max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header with prominent close button */}
            <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between shadow-2xs">
              <div className="min-w-0 pr-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#f97316]">
                  Module {selectedModule.num} Registration
                </span>
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 font-['Poppins'] truncate">
                  {selectedModule.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                aria-label="Close registration"
                className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 active:bg-zinc-300 text-zinc-800 flex items-center justify-center cursor-pointer border border-zinc-300 shrink-0 shadow-2xs"
              >
                <X size={20} className="stroke-[2.5]" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-7 flex-1 overscroll-contain">
              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold font-['Poppins'] text-zinc-900">
                    Registration Confirmed!
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Thank you, <strong>{regForm.name}</strong>. Class details and attendance link for <strong>Module {selectedModule.num}: {selectedModule.title}</strong> have been sent to <strong>{regForm.email}</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedModule(null)}
                      className="px-6 py-2.5 bg-[#18181a] hover:bg-black text-white text-xs font-bold uppercase rounded-xl cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-4">
                    <div className="flex items-center gap-3 text-xs text-zinc-600 font-semibold bg-zinc-50 p-2.5 rounded-xl border border-zinc-200">
                      <span>Batch: <strong className="text-zinc-900">{selectedModule.batch}</strong></span>
                      <span>•</span>
                      <span>Fees: <strong className="text-[#f97316]">{selectedModule.fees}</strong></span>
                    </div>
                  </div>

                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Your Full Name*</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Email Address*</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={regForm.email}
                      onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase mb-1">Company / Commodity Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Agri Exports Pvt Ltd"
                      value={regForm.company}
                      onChange={(e) => setRegForm({ ...regForm, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-lg text-sm text-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-800"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 bg-[#18181a] hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-md"
                    >
                      Confirm Enrollment ({selectedModule.fees})
                    </button>
                  </div>
                </form>
              </div>
            )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
