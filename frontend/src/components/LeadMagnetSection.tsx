import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { storageService } from '../services/storageService';

export const LeadMagnetSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!email && !phone)) return;

    storageService.addInquiry({
      name,
      email: email || 'Lead-Magnet-Subscriber',
      phone,
      subject: 'Downloaded 2026 Global Agri Export Playbook',
      message: 'User requested 2026 Spice & Superfood Price Benchmark Guide PDF'
    });

    setDownloaded(true);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-[#18191b] to-zinc-950 text-white relative overflow-hidden">
      {/* Decorative Brand Color Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#f97316]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          data-reveal="scale"
          className="bg-gradient-to-r from-white/[0.06] to-white/[0.02] border border-zinc-800 rounded-3xl p-8 sm:p-12 lg:p-14 backdrop-blur-md hover:border-orange-500/30 transition-all duration-500"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5" data-reveal="slide-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 text-[#f97316] text-xs font-bold uppercase tracking-wider border border-orange-500/30">
                <Sparkles size={13} />
                <span>FREE TRADE INTELLIGENCE REPORT</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-['Poppins'] leading-tight">
                Download the 2026 Global Agri Export &amp; Spice Pricing Playbook
              </h2>

              <p className="text-base text-zinc-300 leading-relaxed font-normal max-w-xl">
                Get insider pricing formulas, export inspection checklists, HS Codes for 40+ Indian spices, and real FOB vs CIF cost calculators prepared by international trade consultant Athish Ravikanth.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#f97316] shrink-0" />
                  <span>Real Mandi-to-Container FOB calculations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#f97316] shrink-0" />
                  <span>EU, US-FDA &amp; Gulf compliance rules</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#f97316] shrink-0" />
                  <span>Superfood Seeds margin benchmarks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#f97316] shrink-0" />
                  <span>Direct contact with verified trade desk</span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-5" data-reveal="slide-left">
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-zinc-950 shadow-2xl border border-zinc-100 hover:shadow-orange-500/10 transition-shadow duration-300">
                {downloaded ? (
                  <div className="text-center py-6 space-y-3">
                    <div className="w-14 h-14 rounded-full bg-orange-100 text-[#f97316] flex items-center justify-center mx-auto">
                      <Download size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900">Your Guide is Ready!</h3>
                    <p className="text-xs text-zinc-600">
                      We have sent your download link to <span className="font-semibold">{email || phone}</span>. You can also view our latest real-time market data on the platform.
                    </p>
                    <a
                      href="#work-section"
                      className="inline-block mt-2 px-5 py-2.5 bg-[#18191b] hover:bg-black text-white text-xs font-bold uppercase rounded-xl transition-colors cursor-pointer"
                    >
                      Check Live Market Rates
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                      <FileText size={15} className="text-[#f97316]" />
                      <span>Instant PDF Delivery</span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe / Importer"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 94492 59553"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        Business Email (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download size={16} />
                      <span>Download Free Guide Now</span>
                    </button>

                    <p className="text-[10px] text-zinc-400 text-center pt-1">
                      🔒 No spam. Unsubscribe at any time. Direct trade advisory.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
