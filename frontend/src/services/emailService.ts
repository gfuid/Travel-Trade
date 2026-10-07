import emailjs from '@emailjs/browser';
import { storageService } from './storageService';
import { SITE_INFO } from '../data/initialData';

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  topic: string;
  company?: string;
  country?: string;
  notes?: string;
}

export interface RFQDetails {
  name: string;
  email: string;
  phone: string;
  commodity: string;
  quantity: string;
  destination?: string;
  inquiryType: string;
  notes?: string;
}

export interface EmailSendResult {
  success: boolean;
  mode: 'emailjs' | 'local_fallback';
  message: string;
  error?: any;
}

/**
 * Checks whether EmailJS credentials are fully supplied in the environment.
 */
export function isEmailJSConfigured(): boolean {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  return Boolean(
    serviceId &&
    templateId &&
    publicKey &&
    serviceId.trim() !== '' &&
    templateId.trim() !== '' &&
    publicKey.trim() !== ''
  );
}

/**
 * Generates a pre-filled mailto link for direct fallback email sending.
 */
export function generateBookingMailto(booking: BookingDetails): string {
  const recipient = SITE_INFO.email || 'exports@travel-trade.co.in';
  const subject = encodeURIComponent(`[Consultation Booking] ${booking.name} - ${booking.date} (${booking.time})`);
  const body = encodeURIComponent(
    `Dear Athish Ravikanth / Travel & Trade Desk,\n\n` +
    `I have booked a trade consultation session with the following details:\n\n` +
    `📅 Date: ${booking.date}\n` +
    `⏰ Time Slot: ${booking.time}\n` +
    `🎯 Consultation Focus: ${booking.topic}\n` +
    `👤 Name: ${booking.name}\n` +
    `📧 Email: ${booking.email}\n` +
    `📱 WhatsApp / Phone: ${booking.phone}\n` +
    `🏢 Company: ${booking.company || 'N/A'}\n` +
    `🌍 Country / Location: ${booking.country || 'N/A'}\n` +
    `📝 Discussion Agenda:\n${booking.notes || 'Looking forward to evaluating export feasibility.'}\n\n` +
    `Please confirm the calendar invitation and meeting link.\n\n` +
    `Best regards,\n${booking.name}`
  );

  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

/**
 * Generates a one-click Google Calendar Event Creation URL.
 */
export function generateGoogleCalendarUrl(booking: BookingDetails): string {
  try {
    const title = encodeURIComponent(`Trade Consultation with Athish Ravikanth: ${booking.name}`);
    const details = encodeURIComponent(
      `1-on-1 International Trade & Agri Export Advisory Call with Athish Ravikanth.\n\n` +
      `Topic: ${booking.topic}\n` +
      `Client: ${booking.name} (${booking.email}, ${booking.phone})\n` +
      `Company: ${booking.company || 'N/A'}\n` +
      `Agenda: ${booking.notes || 'Trade Advisory'}\n\n` +
      `Travel & Trade | https://travel-trade.co.in`
    );
    const location = encodeURIComponent('Google Meet / Phone Call');

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  } catch {
    return 'https://calendar.google.com';
  }
}

/**
 * Generates pre-filled WhatsApp text for instant booking confirmation.
 */
export function generateWhatsAppBookingUrl(booking: BookingDetails): string {
  const text = 
    `*NEW CONSULTATION SLOT BOOKING - TRAVEL & TRADE*\n\n` +
    `📅 *Date:* ${booking.date}\n` +
    `⏰ *Time Slot:* ${booking.time} (IST)\n` +
    `🎯 *Topic:* ${booking.topic}\n` +
    `👤 *Name:* ${booking.name}\n` +
    `📧 *Email:* ${booking.email}\n` +
    `📱 *Phone:* ${booking.phone}\n` +
    `🏢 *Company:* ${booking.company || 'N/A'}\n` +
    `📝 *Agenda:* ${booking.notes || 'Please share the meeting link.'}`;

  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Dispatches consultation booking via EmailJS.
 * Automatically falls back gracefully to storage + direct communication if credentials are not yet configured.
 */
export async function sendConsultationBookingEmail(booking: BookingDetails): Promise<EmailSendResult> {
  // 1. Always record in local storage / CRM leads
  storageService.addInquiry({
    name: booking.name,
    email: booking.email,
    phone: booking.phone,
    subject: `[BOOKED SLOT] ${booking.topic} - ${booking.date} @ ${booking.time}`,
    message: `Slot: ${booking.date} at ${booking.time} | Topic: ${booking.topic} | Company: ${booking.company || 'N/A'} | Country: ${booking.country || 'N/A'} | Agenda: ${booking.notes || 'N/A'}`
  });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // 2. If EmailJS credentials are provided, send live email
  if (isEmailJSConfigured()) {
    try {
      const templateParams = {
        to_name: 'Athish Ravikanth',
        to_email: SITE_INFO.email,
        from_name: booking.name,
        user_name: booking.name,
        user_email: booking.email,
        user_phone: booking.phone,
        slot_date: booking.date,
        slot_time: booking.time,
        topic: booking.topic,
        company: booking.company || 'Not provided',
        country: booking.country || 'Not provided',
        agenda: booking.notes || 'No specific agenda provided',
        booking_id: `TT-BOOK-${Date.now().toString(36).toUpperCase()}`,
        submission_time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      return {
        success: true,
        mode: 'emailjs',
        message: 'Consultation slot booking email dispatched successfully via EmailJS!'
      };
    } catch (error) {
      console.error('EmailJS booking dispatch error:', error);
      return {
        success: true, // Still marked success for user experience, data saved locally
        mode: 'local_fallback',
        message: 'Saved to Trade Desk. EmailJS service returned an error.',
        error
      };
    }
  }

  // 3. Fallback when user hasn't added credentials yet (as mentioned in request)
  console.info(
    '%c[EmailJS Notice] EmailJS credentials not set yet. The booking has been recorded locally in inquiries.',
    'color: #f97316; font-weight: bold;'
  );
  console.info('Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in frontend/.env to enable live delivery.');

  return {
    success: true,
    mode: 'local_fallback',
    message: 'Booking recorded successfully. EmailJS credentials pending setup.'
  };
}

/**
 * Dispatches Commodity RFQ quote via EmailJS or fallback.
 */
export async function sendRFQEmail(rfq: RFQDetails): Promise<EmailSendResult> {
  storageService.addInquiry({
    name: rfq.name,
    email: rfq.email,
    phone: rfq.phone,
    subject: `[${rfq.inquiryType.toUpperCase()}] RFQ: ${rfq.commodity} (${rfq.quantity})`,
    message: `Commodity: ${rfq.commodity} | Volume: ${rfq.quantity} | Port: ${rfq.destination || 'Not specified'} | Notes: ${rfq.notes || 'None'}`
  });

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (isEmailJSConfigured()) {
    try {
      const templateParams = {
        to_name: 'Athish Ravikanth',
        to_email: SITE_INFO.email,
        from_name: rfq.name,
        user_name: rfq.name,
        user_email: rfq.email,
        user_phone: rfq.phone,
        inquiry_type: rfq.inquiryType,
        commodity: rfq.commodity,
        quantity: rfq.quantity,
        destination: rfq.destination || 'Not specified',
        notes: rfq.notes || 'No specific notes',
        rfq_id: `TT-RFQ-${Date.now().toString(36).toUpperCase()}`,
        submission_time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      return {
        success: true,
        mode: 'emailjs',
        message: 'RFQ inquiry dispatched successfully via EmailJS!'
      };
    } catch (error) {
      console.error('EmailJS RFQ dispatch error:', error);
      return {
        success: true,
        mode: 'local_fallback',
        message: 'Saved to Trade Desk. EmailJS service returned an error.',
        error
      };
    }
  }

  return {
    success: true,
    mode: 'local_fallback',
    message: 'RFQ recorded successfully. EmailJS credentials pending setup.'
  };
}
