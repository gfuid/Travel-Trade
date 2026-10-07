import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  X, 
  Send, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  ArrowLeft, 
  ExternalLink, 
  MessageSquare, 
  Mail, 
  User, 
  Globe2, 
  FileText, 
  Sparkles,
  Building2,
  Phone
} from 'lucide-react';
import { SITE_INFO } from '../data/initialData';
import { 
  sendConsultationBookingEmail, 
  sendRFQEmail, 
  generateBookingMailto, 
  generateGoogleCalendarUrl, 
  generateWhatsAppBookingUrl,
  BookingDetails,
  RFQDetails,
  isEmailJSConfigured
} from '../services/emailService';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCommodity?: string;
  initialTab?: 'slot' | 'rfq';
}

const AVAILABLE_SLOTS = [
  { id: 'slot-1', time: '10:00 AM - 10:30 AM IST', label: 'Morning Slot', period: 'Morning' },
  { id: 'slot-2', time: '11:30 AM - 12:00 PM IST', label: 'Morning Slot', period: 'Morning' },
  { id: 'slot-3', time: '02:00 PM - 02:30 PM IST', label: 'Afternoon Slot', period: 'Afternoon' },
  { id: 'slot-4', time: '03:30 PM - 04:00 PM IST', label: 'Afternoon Slot', period: 'Afternoon' },
  { id: 'slot-5', time: '05:00 PM - 05:30 PM IST', label: 'Evening Slot', period: 'Evening' },
  { id: 'slot-6', time: '06:30 PM - 07:00 PM IST', label: 'Evening Slot', period: 'Evening' },
];

const CONSULTATION_TOPICS = [
  '1-on-1 Agri Export Strategy (Spices, Grains, Feed)',
  'Container Shipping & FOB/CIF Pricing Breakdown',
  'Safe International Payment Terms (LC, SBLC, Advance, ECGC)',
  'Overseas Importer Outreach & Buyer Due Diligence',
  'Mandi Quality Procurement (APMC Sourcing from India)',
  'Beginner Exporter Advisory & Step-by-Step Roadmap',
];

const COMMODITY_OPTIONS = [
  'Turmeric (Fingers / Powder)',
  'Kashmiri Saffron (Mongra)',
  'Black Pepper (500-550 GL)',
  'Red Chilli (Teja / Sanam)',
  'Clove (Madagascar / Zanzibar)',
  'Split Cassia',
  'Chia Seeds (Superfood)',
  'Quinoa Seeds',
  'Pumpkin Seeds',
  'Flax Seeds',
  'Vermi Compost (Organic)',
  'Channapatna Wooden Toys',
  'Other Agri Commodity / Bulk Spices'
];

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  defaultCommodity = '',
  initialTab
}) => {
  // Determine if this was opened for consultation or a product inquiry
  const isConsultationIntent = useMemo(() => {
    if (initialTab === 'slot') return true;
    if (initialTab === 'rfq') return false;
    const lower = (defaultCommodity || '').toLowerCase();
    return (
      lower.includes('consultation') || 
      lower.includes('slot') || 
      lower.includes('advisory') || 
      lower.includes('call') ||
      lower === ''
    );
  }, [defaultCommodity, initialTab]);

  const [activeTab, setActiveTab] = useState<'slot' | 'rfq'>(isConsultationIntent ? 'slot' : 'rfq');

  // --- SLOT BOOKING FLOW STATES ---
  const [bookingStep, setBookingStep] = useState<'calendar' | 'form' | 'confirmed'>('calendar');
  const [currentMonthDate, setCurrentMonthDate] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    // If tomorrow is Sunday, advance to Monday
    if (tomorrow.getDay() === 0) {
      tomorrow.setDate(tomorrow.getDate() + 1);
    }
    return tomorrow;
  });
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM - 10:30 AM IST');
  const [selectedTopic, setSelectedTopic] = useState<string>(CONSULTATION_TOPICS[0]);

  // User details for booking
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userCompany, setUserCompany] = useState('');
  const [userCountry, setUserCountry] = useState('');
  const [userNotes, setUserNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastBookingData, setLastBookingData] = useState<BookingDetails | null>(null);

  // --- COMMODITY RFQ STATES ---
  const [commodity, setCommodity] = useState(defaultCommodity || 'Turmeric (Fingers / Powder)');
  const [inquiryType, setInquiryType] = useState<'export' | 'domestic' | 'consultation'>('export');
  const [quantity, setQuantity] = useState('1 Metric Ton');
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll to top when step or tab changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [bookingStep, activeTab]);
  const [destination, setDestination] = useState('');
  const [rfqName, setRfqName] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqPhone, setRfqPhone] = useState('');
  const [rfqMessage, setRfqMessage] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  // Sync prop changes
  useEffect(() => {
    if (defaultCommodity) {
      const lower = defaultCommodity.toLowerCase();
      if (lower.includes('consultation') || lower.includes('slot') || lower.includes('advisory')) {
        setActiveTab('slot');
      } else {
        setActiveTab('rfq');
        setCommodity(defaultCommodity);
      }
    } else if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [defaultCommodity, initialTab, isOpen]);

  // Handle ESC key press to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Calendar calculations
  const calendarDays = useMemo(() => {
    const year = currentMonthDate.getFullYear();
    const month = currentMonthDate.getMonth();
    
    // First day of month (0 = Sun, 1 = Mon, ... 6 = Sat)
    const firstDayIndex = new Date(year, month, 1).getDay();
    // Days in current month
    const totalDays = new Date(year, month + 1, 0).getDate();
    // Days in previous month
    const prevMonthDays = new Date(year, month, 0).getDate();

    // Adjust for Monday-first calendar (Mon=0, Sun=6)
    const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

    const days = [];

    // Previous month filler days
    for (let i = startOffset - 1; i >= 0; i--) {
      days.push({
        dayNumber: prevMonthDays - i,
        date: new Date(year, month - 1, prevMonthDays - i),
        isCurrentMonth: false,
        isPast: true,
        isSunday: false
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Current month days
    for (let d = 1; d <= totalDays; d++) {
      const dateObj = new Date(year, month, d);
      dateObj.setHours(0, 0, 0, 0);
      const isPast = dateObj.getTime() < today.getTime();
      const isSunday = dateObj.getDay() === 0;

      days.push({
        dayNumber: d,
        date: dateObj,
        isCurrentMonth: true,
        isPast,
        isSunday
      });
    }

    // Next month filler days to complete grid (up to 35 or 42)
    const remaining = (7 - (days.length % 7)) % 7;
    for (let n = 1; n <= remaining; n++) {
      days.push({
        dayNumber: n,
        date: new Date(year, month + 1, n),
        isCurrentMonth: false,
        isPast: false,
        isSunday: false
      });
    }

    return days;
  }, [currentMonthDate]);

  const handlePrevMonth = () => {
    const now = new Date();
    const prev = new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() - 1, 1);
    if (prev.getFullYear() < now.getFullYear() || (prev.getFullYear() === now.getFullYear() && prev.getMonth() < now.getMonth())) {
      return; // Do not go into the past
    }
    setCurrentMonthDate(prev);
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() + 1, 1));
  };

  const isSameDay = (d1: Date, d2: Date) => {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const formattedSelectedDate = useMemo(() => {
    return selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }, [selectedDate]);

  // Handle consultation booking submit
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || (!userEmail.trim() && !userPhone.trim())) return;

    setIsSubmitting(true);
    const bookingDetails: BookingDetails = {
      name: userName.trim(),
      email: userEmail.trim(),
      phone: userPhone.trim(),
      date: formattedSelectedDate,
      time: selectedSlot,
      topic: selectedTopic,
      company: userCompany.trim(),
      country: userCountry.trim(),
      notes: userNotes.trim()
    };

    setLastBookingData(bookingDetails);

    try {
      await sendConsultationBookingEmail(bookingDetails);
    } catch (err) {
      console.warn('Booking dispatched with local storage fallback:', err);
    } finally {
      setIsSubmitting(false);
      setBookingStep('confirmed');
    }
  };

  // Handle RFQ quote submit
  const handleRFQSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqName.trim() || (!rfqEmail.trim() && !rfqPhone.trim())) return;

    setIsSubmitting(true);
    const rfqDetails: RFQDetails = {
      name: rfqName.trim(),
      email: rfqEmail.trim() || 'Direct-Phone-RFQ',
      phone: rfqPhone.trim(),
      commodity,
      quantity,
      destination: destination.trim(),
      inquiryType,
      notes: rfqMessage.trim()
    };

    try {
      await sendRFQEmail(rfqDetails);
    } catch (err) {
      console.warn('RFQ dispatched with local fallback:', err);
    } finally {
      setIsSubmitting(false);
      setRfqSubmitted(true);
    }
  };

  const resetAll = () => {
    setBookingStep('calendar');
    setRfqSubmitted(false);
    setUserName('');
    setUserEmail('');
    setUserPhone('');
    setUserCompany('');
    setUserCountry('');
    setUserNotes('');
    setRfqName('');
    setRfqEmail('');
    setRfqPhone('');
    setRfqMessage('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm p-2.5 sm:p-4 md:p-6 flex justify-center items-start sm:items-center animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Modal Dialog Card */}
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-zinc-200 overflow-hidden flex flex-col my-auto max-h-[94dvh] sm:max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Brand Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#f97316] via-[#ea580c] to-[#18191b] shrink-0" />

        {/* 1. STICKY MODAL HEADER - Close Cross button is ALWAYS visible on all mobile screens */}
        <div className="sticky top-0 z-40 bg-white/98 backdrop-blur-md px-4 sm:px-6 py-3 sm:py-3.5 border-b border-zinc-200 flex items-center justify-between shadow-2xs shrink-0">
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] animate-pulse shrink-0" />
            <span className="text-xs sm:text-sm font-bold text-zinc-950 font-['Poppins'] truncate">
              {activeTab === 'slot' ? 'Book 1-on-1 Trade Consultation' : 'Instant Commodity RFQ'}
            </span>
          </div>

          {/* HIGH-VISIBILITY CLOSE BUTTON: Positioned in sticky header, high contrast, guaranteed visibility */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-zinc-100 hover:bg-zinc-200 active:bg-zinc-300 text-zinc-800 flex items-center justify-center transition-all cursor-pointer border border-zinc-300 shrink-0 shadow-xs ring-1 ring-zinc-900/5 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
          >
            <X size={20} className="stroke-[2.5] text-zinc-900" />
          </button>
        </div>

        {/* 2. MODE SWITCH TABS: Calendar Slot vs Commodity RFQ */}
        <div className="px-4 sm:px-6 pt-3 pb-2 bg-zinc-50 border-b border-zinc-200/80 shrink-0">
          <div className="grid grid-cols-2 p-1 bg-zinc-200/70 rounded-xl gap-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setActiveTab('slot');
                if (bookingStep === 'confirmed') setBookingStep('calendar');
              }}
              className={`py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'slot'
                  ? 'bg-white text-zinc-950 shadow-xs font-black border border-zinc-200'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <CalendarIcon size={14} className={activeTab === 'slot' ? 'text-[#f97316]' : 'text-zinc-500'} />
              <span className="truncate">Book Slot (Calendar)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('rfq');
              }}
              className={`py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'rfq'
                  ? 'bg-white text-zinc-950 shadow-xs font-black border border-zinc-200'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <Zap size={14} className={activeTab === 'rfq' ? 'text-[#f97316]' : 'text-zinc-500'} />
              <span className="truncate">Commodity RFQ</span>
            </button>
          </div>
        </div>

        {/* 3. SCROLLABLE MODAL BODY */}
        <div ref={scrollContainerRef} className="overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 flex-1 overscroll-contain">
          
          {/* =============================================================== */}
          {/* TAB 1: CONSULTATION SLOT BOOKING (Calendar -> Form -> Email)     */}
          {/* =============================================================== */}
          {activeTab === 'slot' && (
            <div>
              {/* STEP 1: CALENDAR & TIME SLOT SELECTION */}
              {bookingStep === 'calendar' && (
                <div className="space-y-5">
                  {/* Explanatory Banner */}
                  <div className="bg-orange-50/80 border border-orange-200/70 rounded-xl p-3 sm:p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#f97316] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles size={16} />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-zinc-900">
                        30-Minute 1-on-1 Strategy Session with Athish Ravikanth
                      </div>
                      <div className="text-[11px] text-zinc-600 mt-0.5">
                        Select an available date and time slot below. In the next step, share your details to receive meeting coordinates straight to your email.
                      </div>
                    </div>
                  </div>

                  {/* Consultation Topic Select */}
                  <div className="text-left">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Consultation Objective / Focus
                    </label>
                    <select
                      value={selectedTopic}
                      onChange={(e) => setSelectedTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs font-medium text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] transition-all"
                    >
                      {CONSULTATION_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Interactive Calendar Component */}
                  <div className="border border-zinc-200 rounded-2xl p-3.5 sm:p-4 bg-zinc-50/50">
                    {/* Month Header Navigation */}
                    <div className="flex items-center justify-between mb-3.5">
                      <div className="text-xs sm:text-sm font-bold text-zinc-900 flex items-center gap-2">
                        <CalendarIcon size={16} className="text-[#f97316]" />
                        <span>
                          {currentMonthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                          aria-label="Previous month"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="p-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700 cursor-pointer"
                          aria-label="Next month"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Day Names Row */}
                    <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
                        <div key={idx} className="text-[10px] font-bold text-zinc-500 uppercase py-1">
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {calendarDays.map((item, idx) => {
                        const isSelected = isSameDay(item.date, selectedDate);
                        const isToday = isSameDay(item.date, new Date());
                        const isDisabled = item.isPast || !item.isCurrentMonth || item.isSunday;

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isDisabled}
                            onClick={() => setSelectedDate(item.date)}
                            className={`h-9 sm:h-10 text-xs rounded-xl font-semibold flex items-center justify-center relative transition-all ${
                              isSelected
                                ? 'bg-[#f97316] text-white shadow-md font-bold scale-105 z-10'
                                : isDisabled
                                ? 'text-zinc-300 bg-transparent cursor-not-allowed'
                                : 'bg-white hover:bg-orange-50 text-zinc-800 border border-zinc-200/70 hover:border-orange-300 cursor-pointer'
                            }`}
                          >
                            <span>{item.dayNumber}</span>
                            {isToday && !isSelected && (
                              <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#f97316]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-zinc-200/80 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>Mon - Sat Availability</span>
                      <span className="text-[#f97316] font-semibold">Sundays Closed</span>
                    </div>
                  </div>

                  {/* Time Slots for Selected Date */}
                  <div className="text-left space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-700 flex items-center gap-1.5">
                        <Clock size={13} className="text-[#f97316]" />
                        <span>Select Available Slot for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                      </label>
                      <span className="text-[10px] text-zinc-400 font-medium">Timezone: IST (GMT+5:30)</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {AVAILABLE_SLOTS.map((slot) => {
                        const isSlotSelected = selectedSlot === slot.time;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setSelectedSlot(slot.time)}
                            className={`py-2 px-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                              isSlotSelected
                                ? 'bg-zinc-900 border-zinc-900 text-white shadow-sm ring-2 ring-[#f97316]/50'
                                : 'bg-white border-zinc-200 text-zinc-700 hover:border-[#f97316] hover:bg-orange-50/40'
                            }`}
                          >
                            <div className="text-[10px] text-zinc-400 font-medium">{slot.period}</div>
                            <div className="text-xs font-bold leading-tight mt-0.5">{slot.time.replace(' IST', '')}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Action: Proceed to details */}
                  <div className="pt-2 border-t border-zinc-200 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingStep('form')}
                      className="w-full py-3.5 bg-[#f97316] hover:bg-[#ea580c] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Proceed to Enter Details</span>
                      <ArrowRight size={15} />
                    </button>

                    <div className="flex items-center justify-center gap-3 text-[11px] text-zinc-500 pt-1">
                      <span className="flex items-center gap-1">
                        <ShieldCheck size={13} className="text-emerald-600" />
                        Free Consultation
                      </span>
                      <span>•</span>
                      <span>Zero Obligation</span>
                      <span>•</span>
                      <span>Google Meet Link via Email</span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: USER CONTACT DETAILS FORM */}
              {bookingStep === 'form' && (
                <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
                  {/* Selected Slot Recap Banner with Change Button */}
                  <div className="bg-zinc-900 text-white p-3 sm:p-3.5 rounded-xl flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase font-bold text-[#f97316] tracking-wider">
                        Slot Reserved
                      </div>
                      <div className="text-xs sm:text-sm font-bold truncate">
                        {formattedSelectedDate} @ {selectedSlot}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {selectedTopic}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingStep('calendar')}
                      className="text-xs text-[#f97316] hover:underline shrink-0 font-bold px-2 py-1 bg-zinc-800 rounded-lg cursor-pointer"
                    >
                      Change Slot
                    </button>
                  </div>

                  <div className="text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Please provide your contact information:
                  </div>

                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          placeholder="e.g. Athish / Rahul Sharma"
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                        />
                        <User size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        WhatsApp / Phone *
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          placeholder="+91 94492 59553"
                          value={userPhone}
                          onChange={(e) => setUserPhone(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                        />
                        <Phone size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                      </div>
                    </div>
                  </div>

                  {/* Business Email */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Business Email (Meeting coordinates will be sent here) *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="buyer@globaltrade.com"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                      <Mail size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                    </div>
                  </div>

                  {/* Company & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        Company / Business Name
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="e.g. Apex Agri Exports"
                          value={userCompany}
                          onChange={(e) => setUserCompany(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                        />
                        <Building2 size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                        Country / City
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="e.g. Dubai, UAE / India"
                          value={userCountry}
                          onChange={(e) => setUserCountry(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                        />
                        <Globe2 size={14} className="absolute left-2.5 top-3 text-zinc-400" />
                      </div>
                    </div>
                  </div>

                  {/* Agenda / Questions */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Key Topics / Questions You Want To Discuss
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Looking to export turmeric and spices to Southeast Asia, need guidance on buyer verification and payment security."
                      value={userNotes}
                      onChange={(e) => setUserNotes(e.target.value)}
                      className="w-full px-3 py-2.5 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-[#f97316] resize-none"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBookingStep('calendar')}
                      className="w-full sm:w-1/3 py-3 border border-zinc-300 text-zinc-700 font-bold text-xs uppercase rounded-xl hover:bg-zinc-100 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-2/3 py-3.5 bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Processing Booking...</span>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Confirm &amp; Dispatch Booking</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: CONFIRMED BOOKING SCREEN */}
              {bookingStep === 'confirmed' && lastBookingData && (
                <div className="text-center py-4 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                    <CheckCircle2 size={36} />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-zinc-900 font-['Poppins']">
                      Consultation Slot Confirmed!
                    </h3>
                    <p className="text-xs text-zinc-600 max-w-md mx-auto mt-1 leading-relaxed">
                      Thank you, <strong className="text-zinc-900">{lastBookingData.name}</strong>. Meeting details have been dispatched to your email <strong className="text-zinc-900">{lastBookingData.email}</strong>.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-left max-w-md mx-auto space-y-2 text-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-200">
                      <span className="text-zinc-500 font-medium">Session:</span>
                      <span className="font-bold text-zinc-900">{lastBookingData.topic}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 font-medium">Date:</span>
                      <span className="font-bold text-[#f97316]">{lastBookingData.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 font-medium">Time:</span>
                      <span className="font-bold text-zinc-900">{lastBookingData.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 font-medium">Meeting Link:</span>
                      <span className="font-semibold text-emerald-600">Google Meet (Sent to Email)</span>
                    </div>
                  </div>

                  {/* Action Shortcuts */}
                  <div className="pt-2 flex flex-col gap-2 max-w-md mx-auto">
                    {/* Add to Google Calendar */}
                    <a
                      href={generateGoogleCalendarUrl(lastBookingData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 bg-[#4285F4] hover:bg-[#3367d6] text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <CalendarIcon size={16} />
                      <span>Add to Google Calendar</span>
                      <ExternalLink size={13} />
                    </a>

                    {/* WhatsApp instant confirmation */}
                    <a
                      href={generateWhatsAppBookingUrl(lastBookingData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <MessageSquare size={16} />
                      <span>Confirm Instantly via WhatsApp Desk</span>
                    </a>

                    {/* Fallback direct email client */}
                    <a
                      href={generateBookingMailto(lastBookingData)}
                      className="w-full py-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Mail size={14} />
                      <span>Open Pre-filled Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={resetAll}
                      className="w-full py-2.5 mt-1 text-xs font-bold text-zinc-500 hover:text-zinc-900 cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 2: COMMODITY RFQ (Direct Quote Request)                     */}
          {/* =============================================================== */}
          {activeTab === 'rfq' && (
            <div>
              {rfqSubmitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-orange-100 text-[#f97316] flex items-center justify-center mx-auto ring-8 ring-orange-50">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900">RFQ Received Successfully!</h3>
                  <p className="text-xs sm:text-sm text-zinc-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-zinc-900">{rfqName}</span>. Our international trade desk is preparing your customized FOB/CIF price breakdown and will contact you within 4-12 hours.
                  </p>

                  <div className="pt-3 flex flex-col gap-2.5 max-w-sm mx-auto">
                    <button
                      type="button"
                      onClick={() => {
                        const rfQText = `*OFFICIAL COMMODITY RFQ - TRAVEL & TRADE*\n\n` +
                          `👤 *Name:* ${rfqName || 'Prospective Buyer'}\n` +
                          `📦 *Commodity:* ${commodity}\n` +
                          `⚖️ *Volume:* ${quantity}\n` +
                          `🌐 *Type:* ${inquiryType === 'export' ? 'International Export (FOB/CIF)' : inquiryType === 'domestic' ? 'Domestic Mandi Bulk' : 'Trade Advisory'}\n` +
                          `📍 *Target Port/City:* ${destination || 'To be discussed'}\n` +
                          `📱 *Contact:* ${rfqPhone || rfqEmail || 'Shared via chat'}\n` +
                          `📝 *Notes:* ${rfqMessage || 'Please share product specifications, latest lab report, and best pricing.'}`;

                        window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(rfQText)}`, '_blank');
                        onClose();
                      }}
                      className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                    >
                      <MessageSquare size={16} />
                      <span>Send Directly on WhatsApp for Instant Quote</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetAll}
                      className="w-full py-2.5 text-xs font-semibold text-zinc-500 hover:text-zinc-800 cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRFQSubmit} className="space-y-3.5 text-left">
                  {/* Header Subtitle */}
                  <div className="mb-2">
                    <h4 className="text-lg font-bold text-zinc-900 tracking-tight">
                      Request FOB / CIF Export Quote
                    </h4>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Get authentic APMC Mandi rates, Nhava Sheva FOB, and CIF ocean freight pricing directly from Athish Ravikanth.
                    </p>
                  </div>

                  {/* Inquiry Type Tabs */}
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-zinc-100 rounded-xl text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setInquiryType('export')}
                      className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
                        inquiryType === 'export'
                          ? 'bg-white text-zinc-900 shadow-xs font-bold border border-zinc-200'
                          : 'text-zinc-500 hover:text-zinc-800'
                      }`}
                    >
                      🚢 Export FOB/CIF
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType('domestic')}
                      className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
                        inquiryType === 'domestic'
                          ? 'bg-white text-zinc-900 shadow-xs font-bold border border-zinc-200'
                          : 'text-zinc-500 hover:text-zinc-800'
                      }`}
                    >
                      🇮🇳 Domestic Mandi
                    </button>
                    <button
                      type="button"
                      onClick={() => setInquiryType('consultation')}
                      className={`py-2 rounded-lg transition-all text-center cursor-pointer ${
                        inquiryType === 'consultation'
                          ? 'bg-white text-zinc-900 shadow-xs font-bold border border-zinc-200'
                          : 'text-zinc-500 hover:text-zinc-800'
                      }`}
                    >
                      📊 Advisory Call
                    </button>
                  </div>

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
                        {COMMODITY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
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
                        value={rfqName}
                        onChange={(e) => setRfqName(e.target.value)}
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
                        value={rfqPhone}
                        onChange={(e) => setRfqPhone(e.target.value)}
                        className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Work Email
                    </label>
                    <input
                      type="email"
                      placeholder="buyer@internationaltrade.com"
                      value={rfqEmail}
                      onChange={(e) => setRfqEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-300 rounded-xl text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#f97316]"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 space-y-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-[#f97316] hover:bg-[#ea580c] disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={15} />
                      <span>{isSubmitting ? 'Dispatching RFQ...' : 'Submit Official RFQ'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const rfQText = `*OFFICIAL COMMODITY RFQ - TRAVEL & TRADE*\n\n` +
                          `👤 *Name:* ${rfqName || 'Prospective Buyer'}\n` +
                          `📦 *Commodity:* ${commodity}\n` +
                          `⚖️ *Volume:* ${quantity}\n` +
                          `🌐 *Type:* ${inquiryType === 'export' ? 'International Export (FOB/CIF)' : inquiryType === 'domestic' ? 'Domestic Mandi Bulk' : 'Trade Advisory'}\n` +
                          `📍 *Target Port/City:* ${destination || 'To be discussed'}\n` +
                          `📱 *Contact:* ${rfqPhone || rfqEmail || 'Shared via chat'}\n` +
                          `📝 *Notes:* ${rfqMessage || 'Please share product specifications, latest lab report, and best pricing.'}`;

                        window.open(`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(rfQText)}`, '_blank');
                        onClose();
                      }}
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
              )}
            </div>
          )}

        </div>

        {/* 4. BOTTOM MOBILE ACCESSIBLE FOOTER */}
        <div className="px-4 py-2.5 bg-zinc-50 border-t border-zinc-200/80 flex items-center justify-between text-[11px] text-zinc-500 shrink-0">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span>Encrypted Trade Inquiries</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs text-zinc-500 hover:text-zinc-900 font-semibold cursor-pointer underline sm:hidden"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
