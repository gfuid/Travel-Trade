import React, { useState, useEffect } from 'react';
import { X, Send, MessageSquare, CheckCircle, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { SITE_INFO } from '../data/initialData';
import { storageService } from '../services/storageService';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCommodity?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultCommodity = ''
}) => {
  const [commodity, setCommodity] = useState(defaultCommodity || 'Turmeric');
  const [inquiryType, setInquiryType] = useState<'export' | 'domestic' | 'consultation'>('export');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState('1 Metric Ton');
  const [destination, setDestination] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultCommodity) {
      setCommodity(defaultCommodity);
    }
  }, [defaultCommodity]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!email && !phone)) return;

    storageService.addInquiry({
      name,
      email: email || 'Direct-Phone-RFQ',
      phone,
      subject: `[${inquiryType.toUpperCase()}] RFQ: ${commodity} (${quantity})`,
      message: `Destination/Port: ${destination || 'Not specified'} | Quantity: ${quantity} | Notes: ${message}`
    });

    setSubmitted(true);
  };

  const handleWhatsAppInstant = () => {
    const rfQText = `*OFFICIAL COMMODITY RFQ - TRAVEL & TRADE*\n\n` +
      `👤 *Name:* ${name || 'Prospective Buyer'}\n` +
      `📦 *Commodity:* ${commodity}\n` +
      `⚖️ *Volume:* ${quantity}\n` +
      `🌐 *Type:* ${inquiryType === 'export' ? 'International Export (FOB/CIF)' : inquiryType === 'domestic' ? 'Domestic Mandi Bulk' : 'Trade Advisory'}\n` +
      `📍 *Target Port/City:* ${destination || 'To be discussed'}\n` +
      `📱 *Contact:* ${phone || email || 'Shared via chat'}\n` +
      `📝 *Notes:* ${message || 'Please share product specifications, latest lab report, and best pricing.'}`;

    window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(rfQText)}`, '_blank');
    onClose();
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setDestination('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl shadow-2xl border border-zinc-200 w-full max-w-lg overflow-hidden relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header with Brand Accent Border */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#f97316] via-[#ea580c] to-[#18191b]" />

        <div className="p-6 sm:p-7">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-zinc-700 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-orange-100 text-[#f97316] flex items-center justify-center mx-auto">
                <CheckCircle size={36} />
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">RFQ Received Successfully!</h3>
              <p className="text-sm text-zinc-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold">{name}</span>. Our international trade desk is preparing your customized FOB/CIF price breakdown and will contact you within 4-12 hours.
              </p>

              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  onClick={handleWhatsAppInstant}
                  className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageSquare size={18} />
                  <span>Send Directly on WhatsApp for Instant Quote</span>
                </button>
                <button
                  onClick={resetForm}
                  className="w-full py-2.5 text-xs font-semibold text-zinc-500 hover:text-zinc-800 cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Header Title */}
              <div className="mb-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#f97316] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <Zap size={12} className="fill-[#f97316]" />
                  <span>FAST-TRACK COMMODITY RFQ</span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">
                  Request Instant Export Quote
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Get authentic APMC Mandi rates, FOB Nhava Sheva &amp; CIF international pricing directly from Athish Ravikanth.
                </p>
              </div>

              {/* Inquiry Type Tabs */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-zinc-100 rounded-xl mb-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setInquiryType('export')}
                  className={`py-2 rounded-lg transition-all text-center ${
                    inquiryType === 'export'
                      ? 'bg-white text-[#0f1914] shadow-xs font-bold border border-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  🚢 Global Export
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType('domestic')}
                  className={`py-2 rounded-lg transition-all text-center ${
                    inquiryType === 'domestic'
                      ? 'bg-white text-[#0f1914] shadow-xs font-bold border border-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  🇮🇳 Domestic Bulk
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType('consultation')}
                  className={`py-2 rounded-lg transition-all text-center ${
                    inquiryType === 'consultation'
                      ? 'bg-white text-[#0f1914] shadow-xs font-bold border border-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-800'
                  }`}
                >
                  📊 Advisory Call
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Commodity Selection & Volume */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Commodity
                    </label>
                    <select
                      value={commodity}
                      onChange={(e) => setCommodity(e.target.value)}
                      className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    >
                      <option value="Turmeric">Turmeric (Fingers / Powder)</option>
                      <option value="Saffron">Kashmiri Saffron (Mongra)</option>
                      <option value="Black Pepper">Black Pepper (500-550 GL)</option>
                      <option value="Red Chilli">Red Chilli (Teja / Sanam)</option>
                      <option value="Clove">Clove (Madagascar / Zanzibar)</option>
                      <option value="Split Cassia">Split Cassia</option>
                      <option value="Chia Seeds">Chia Seeds (Superfood)</option>
                      <option value="Quinoa Seeds">Quinoa Seeds</option>
                      <option value="Pumpkin Seeds">Pumpkin Seeds</option>
                      <option value="Flax Seeds">Flax Seeds</option>
                      <option value="Vermi Compost">Vermi Compost (Organic)</option>
                      <option value="Wooden Toys">Channapatna Wooden Toys</option>
                      <option value="Other / Multiple">Other Spices / Custom Requirement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Estimated Volume
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    >
                      <option value="Sample Order (1-50 Kg)">Sample Order (1-50 Kg)</option>
                      <option value="500 Kg - 1 Metric Ton">500 Kg - 1 Metric Ton</option>
                      <option value="1 - 5 Metric Tons">1 - 5 Metric Tons</option>
                      <option value="1 x 20ft FCL Container">1 x 20ft FCL Container</option>
                      <option value="1 x 40ft FCL Container">1 x 40ft FCL Container</option>
                      <option value="Monthly Contract Supply">Monthly Contract Supply</option>
                    </select>
                  </div>
                </div>

                {/* Target Port or Destination */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                    Target Destination / Port of Discharge
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jebel Ali (Dubai) / Hamburg (Germany) / Nhava Sheva (India)"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                  />
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Athish / Global Importer"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      WhatsApp / Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 94492 59553"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                    Work Email (Optional for Fast Quote)
                  </label>
                  <input
                    type="email"
                    placeholder="buyer@internationaltrade.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={15} />
                    <span>Submit Official RFQ</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppInstant}
                    className="w-full py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#1a853e] font-bold text-xs rounded-xl border border-[#25D366]/30 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageSquare size={15} className="text-[#25D366]" />
                    <span>Or Inquire Instantly on WhatsApp Desk</span>
                  </button>
                </div>

                {/* Trust Footer */}
                <div className="pt-2 flex items-center justify-center gap-3 text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck size={13} className="text-[#f97316]" />
                    100% Verified Quality
                  </span>
                  <span>•</span>
                  <span>Zero Spam Guarantee</span>
                  <span>•</span>
                  <span>APEDA / FSSAI Certified</span>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
