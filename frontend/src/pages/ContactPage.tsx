import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageCircle, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';
import { storageService } from '../services/storageService';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    name: '',
    email: '',
    mobile: '',
    commodity: 'Green Cardamom (8mm Bold)',
    inquiryType: 'Instant RFQ & Pricing',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.companyName) return;

    storageService.addInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.mobile,
      subject: `[${formData.inquiryType}] ${formData.commodity} - ${formData.companyName}`,
      message: `Company: ${formData.companyName}\nMobile: ${formData.mobile || 'N/A'}\nCommodity: ${formData.commodity}\nInquiry Type: ${formData.inquiryType}\n\nMessage:\n${formData.message}`
    });

    setSubmitted(true);
  };

  const handleDirectWhatsApp = () => {
    const text = encodeURIComponent(
      `Hi Athish & Travel & Trade Team,\n\nI am contacting from *${formData.companyName || 'our company'}* regarding *${formData.commodity}* (${formData.inquiryType}).\nContact Name: ${formData.name || 'Trader'}\nPhone: ${formData.mobile || 'N/A'}\n\nPlease share current export prices and specifications.`
    );
    window.open(`https://api.whatsapp.com/send?phone=${SITE_INFO.whatsappNumber}&text=${text}`, '_blank');
  };

  return (
    <div className="bg-[#fbfbfb] min-h-screen font-['DM_Sans']">
      
      {/* Top Banner with Brand Colors */}
      <section className="pt-20 pb-12 text-center px-6 max-w-4xl mx-auto" data-reveal="fade-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold uppercase tracking-wider text-orange-700 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse"></span>
          Direct Export &amp; Agri Sourcing Desk
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-zinc-950 tracking-tight font-['Poppins']">
          Connect With Our <span className="text-[#f97316]">Trade Desk</span>
        </h1>
        <p className="mt-3 text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto">
          Direct APMC Mandi sourcing, institutional commodity supply contracts, and verified phytosanitary export documentation.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Headquarters & Contact info */}
          <div className="lg:col-span-5 space-y-8" data-reveal="slide-right">
            <div className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#f97316] block mb-2">
                  Headquarters &amp; Physical Office
                </span>
                <p className="text-base text-zinc-800 font-semibold leading-relaxed">
                  #87, Kanakanagar, R.T Nagar<br />
                  Bangalore 560032, Karnataka, India
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100">
                <span className="text-xs font-bold uppercase tracking-wider text-[#f97316] block mb-2">
                  Institutional Trade Contacts
                </span>
                <div className="space-y-2 text-sm text-zinc-800 font-medium">
                  <div className="flex items-center gap-2">
                    <Mail size={15} className="text-[#f97316]" />
                    <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#ea580c] underline underline-offset-4">
                      {SITE_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={15} className="text-[#f97316]" />
                    <a href={`tel:${SITE_INFO.phone}`} className="hover:text-[#ea580c]">
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center gap-3 text-xs text-zinc-600">
                <Clock size={16} className="text-[#f97316] shrink-0" />
                <span>Mandi hours: 08:00 - 20:00 IST · Instant RFQ turnaround &lt; 2 hrs</span>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="p-6 rounded-2xl bg-[#18191b] text-white border border-zinc-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#25D366]/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center font-bold shadow-md">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-['Poppins']">Fast-Lane WhatsApp Desk</h4>
                  <p className="text-[11px] text-zinc-300">Direct chat with Athish Ravikanth</p>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                Need CIF port rates right now? Skip forms and ping our dispatch desk with your commodity, destination port, and volume.
              </p>
              <button
                type="button"
                onClick={handleDirectWhatsApp}
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-98 cursor-pointer"
              >
                <span>Launch WhatsApp Terminal</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Compliance Badges */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/80 text-xs text-zinc-600 space-y-2">
              <div className="flex items-center gap-2 text-zinc-900 font-bold">
                <ShieldCheck size={16} className="text-[#f97316]" />
                <span>Verified Exporter Standards</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                APEDA Registered · Spices Board India Compliant · FSSAI Certified Lab Analysis · IEC Licensed Global Shipper.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-zinc-200/90 shadow-md" data-reveal="slide-left">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
              <div>
                <h3 className="text-2xl font-bold text-zinc-950 font-['Poppins']">
                  Submit Institutional Inquiry
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Guaranteed official quote with COA &amp; SGS inspection specs within 12 hours
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#f97316] bg-orange-50 border border-orange-100 px-3 py-1 rounded-full">
                Step 1 of 1
              </span>
            </div>

            {submitted ? (
              <div className="p-8 text-center bg-orange-50/50 rounded-2xl border border-orange-200 space-y-3">
                <CheckCircle2 size={40} className="text-[#f97316] mx-auto" />
                <h4 className="text-xl font-bold text-zinc-950 font-['Poppins']">
                  RFQ Received Successfully!
                </h4>
                <p className="text-xs text-zinc-700 leading-relaxed max-w-md mx-auto">
                  Thank you. Athish Ravikanth and the export trade team will review your specs and send a formal proforma quotation to <strong className="text-black">{formData.email}</strong>.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 bg-zinc-900 hover:bg-black text-white text-xs font-bold uppercase rounded-xl transition-all cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                  <button
                    onClick={handleDirectWhatsApp}
                    className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle size={14} />
                    <span>Ping on WhatsApp</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Your Company / Trading Firm*
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Al-Futtaim Global Foods"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Primary Commodity*
                    </label>
                    <select
                      value={formData.commodity}
                      onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    >
                      <option value="Green Cardamom (8mm Bold)">Green Cardamom (Alleppey Bold 8mm)</option>
                      <option value="Black Pepper (TGSEB 550GL)">Tellicherry Black Pepper (550 GL)</option>
                      <option value="Salem Curcumin 5% Turmeric">Salem Finger Turmeric (5% Curcumin)</option>
                      <option value="Dry Ginger (Unbleached)">Unbleached Cochin Dry Ginger</option>
                      <option value="Guntur Red Chilli Sannam S4">Guntur Red Chilli (S4 / Teja)</option>
                      <option value="Whole Cumin Seeds (Machine Clean)">Whole Cumin Seeds (99% Pure)</option>
                      <option value="Ashwagandha Roots (Withanolides 2.5%)">Ashwagandha Roots Grade-A</option>
                      <option value="Moringa Oleifera Leaf Powder">Organic Moringa Leaf Powder</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Contact Person Name*
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mohammed Al-Hassan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Official Work Email*
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. trade@alfuttaim.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      WhatsApp / Mobile (With Country Code)
                    </label>
                    <input
                      type="tel"
                      placeholder="+971 50 123 4567"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Inquiry Intent
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all"
                    >
                      <option value="Instant RFQ & Pricing">Instant FCL / LCL Container Quote</option>
                      <option value="Sample Request">Lab Sample Request (COA / Phytosanitary)</option>
                      <option value="Private Label Packaging">Private Label Retail Packaging</option>
                      <option value="Annual Supply Contract">Annual Fixed-Rate Supply Contract</option>
                      <option value="Consultation / Advisory">1-on-1 Export Consultation with Athish</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                    Order Volume &amp; Target Discharge Port
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Looking for 1x20ft FCL (14 MT) Salem Turmeric, CIF Jebel Ali Port, Dubai. Need delivery by next month."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] focus:bg-white transition-all resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={15} />
                    <span>Request Official Quotation</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectWhatsApp}
                    className="py-4 px-6 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle size={16} />
                    <span>WhatsApp</span>
                  </button>
                </div>

                <p className="text-[11px] text-zinc-500 text-center pt-2">
                  🔒 Strictly confidential B2B trade inquiries. No spam, ever.
                </p>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};
