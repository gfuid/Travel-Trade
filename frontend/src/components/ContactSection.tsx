import React, { useState } from 'react';
import { Mail, MapPin, ArrowRight, CheckCircle2, Phone, Clock, ShieldCheck, Ship, Globe2 } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';
import { storageService } from '../services/storageService';

interface ContactSectionProps {
  prefilledCommodity?: string;
  onOpenQuoteModal?: (commodity?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledCommodity, onOpenQuoteModal }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(prefilledCommodity || 'Agri Commodity Sourcing (FOB / CIF)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (prefilledCommodity) {
      setInquiryType(prefilledCommodity);
    }
  }, [prefilledCommodity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!email && !phone)) return;

    storageService.addInquiry({
      name,
      email: email || 'Direct-Desk-Inquiry',
      phone: phone || undefined,
      subject: `Trade Desk Inquiry: ${inquiryType}`,
      message: `Inquiry Type: ${inquiryType} | Phone: ${phone || 'N/A'} | Notes: ${message || 'No additional notes'}`
    });

    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="py-20 md:py-24 bg-white border-b border-zinc-100 relative overflow-hidden">
      
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Trade Desk Contacts */}
          <div className="lg:col-span-5 space-y-6 text-left" data-reveal="slide-right">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f97316] block mb-1">
                Direct Trade Desk
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 font-['Poppins'] tracking-tight leading-tight">
                Connect With Athish Ravikanth
              </h2>
              <div className="orange-underline" />
            </div>

            <p className="text-sm text-zinc-600 font-normal leading-relaxed">
              Whether you are an overseas importer seeking container-load FOB/CIF quotes from Indian mandis, or an Indian manufacturer looking to build a dependable export revenue pipeline, let&apos;s evaluate your trade feasibility.
            </p>

            {/* Direct Contact Channels */}
            <div className="space-y-3 pt-2 text-xs sm:text-sm font-semibold text-zinc-800">
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-3 hover:text-[#f97316] transition-colors group p-2.5 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-orange-200"
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 group-hover:text-[#f97316] group-hover:border-[#f97316] transition-all shrink-0">
                  <Mail size={15} />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">Email Inquiry</div>
                  <span className="text-xs font-bold text-zinc-900">{SITE_INFO.email}</span>
                </div>
              </a>

              <a
                href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 hover:text-[#f97316] transition-colors group p-2.5 rounded-xl bg-zinc-50 border border-zinc-100 hover:border-orange-200"
              >
                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 group-hover:text-[#f97316] group-hover:border-[#f97316] transition-all shrink-0">
                  <Phone size={15} />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">Direct Phone</div>
                  <span className="text-xs font-bold text-zinc-900">{SITE_INFO.phone}</span>
                </div>
              </a>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-zinc-50 border border-zinc-100 text-zinc-700">
                <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 shrink-0">
                  <MapPin size={15} />
                </div>
                <div>
                  <div className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">Operating Base</div>
                  <span className="text-xs font-bold text-zinc-900">Bangalore, Karnataka, India &bull; Worldwide Port Berths</span>
                </div>
              </div>
            </div>

            {/* Operating Guarantees */}
            <div className="pt-2 grid grid-cols-2 gap-2 text-[11px] text-zinc-600 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#f97316]" />
                <span>APEDA &amp; NABL Tested</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-emerald-600" />
                <span>Response in &lt; 12 Hours</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Ship size={14} className="text-blue-600" />
                <span>Nhava Sheva &amp; Mundra</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Globe2 size={14} className="text-purple-600" />
                <span>15+ Export Destinations</span>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 bg-zinc-50/70 p-6 sm:p-8 rounded-3xl border border-zinc-200/90 shadow-sm text-left" data-reveal="slide-left">
            {submitted ? (
              <div className="bg-white rounded-2xl p-8 border border-zinc-200 text-center space-y-3 shadow-xs">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-base font-bold text-zinc-900 font-['Poppins']">
                  Inquiry Dispatched Successfully!
                </h3>
                <p className="text-xs text-zinc-600 max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out. Athish Ravikanth will review your commodity specifications or advisory request and contact you directly within 12 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#f97316] font-bold underline cursor-pointer pt-2"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Submit Commodity RFQ or Trade Advisory Request
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Kumar or John Smith"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-900 focus:outline-none focus:border-[#f97316] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-900 focus:outline-none focus:border-[#f97316] transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. buyer@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-900 focus:outline-none focus:border-[#f97316] transition-colors"
                  />
                </div>

                {/* Trade Requirement Type Select */}
                <div>
                  <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Requirement Type
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-900 focus:outline-none focus:border-[#f97316] transition-colors cursor-pointer"
                  >
                    <option value="Agri Commodity Sourcing (FOB / CIF)">Agri Commodity Sourcing (FOB / CIF)</option>
                    <option value="Spices & Seeds Export Procurement">Spices &amp; Seeds Export Procurement (Turmeric, Chia, Flax, Chilli)</option>
                    <option value="International Trade & Market Entry Advisory">International Trade &amp; Market Entry Advisory</option>
                    <option value="Mandi Lot Procurement & Lab Purity Testing">Mandi Lot Procurement &amp; Lab Purity Testing</option>
                    <option value="Contract & Incoterms 2020 Review">Contract &amp; Incoterms 2020 Review</option>
                    <option value="Export Sales System & Buyer Deal Structuring">Export Sales System &amp; Buyer Deal Structuring</option>
                    <option value="Online Export Course Enrollment">Online Export Course Enrollment</option>
                    <option value="General Trade Inquiry">General Trade Inquiry</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wider mb-1">
                    Commodity Details, Target Volume or Port Destination
                  </label>
                  <textarea
                    rows={4}
                    placeholder="e.g. Looking for 2x20ft FCL Salem Turmeric Finger (curcumin 4.5%+) CIF Jebel Ali / Hai Phong, or need assistance structuring overseas buyer contracts."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-900 focus:outline-none focus:border-[#f97316] transition-colors resize-none"
                  />
                </div>

                {/* Send Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>Dispatch Trade Inquiry</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

