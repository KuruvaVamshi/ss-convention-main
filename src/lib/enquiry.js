import { venueData } from '../data/venueData';

/**
 * Normalizes Indian phone input by stripping formatting, optional +91 prefix, or leading 0.
 */
export function normalizeIndianMobile(raw = '') {
  let digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

/**
 * Returns today's date in YYYY-MM-DD local format for min-date validation.
 */
export function getLocalTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Validates all required enquiry form fields across ContactPage and HallDetailPage.
 */
export function validateEnquiryFields({
  name,
  phone,
  eventType,
  customEventType,
  date,
  guests,
  hallName,
  slot,
  menuTitle,
}) {
  const errors = {};
  const cleanName = String(name || '').trim();
  const cleanPhone = normalizeIndianMobile(phone);
  const cleanCustomEvent = String(customEventType || '').trim();
  const cleanDate = String(date || '').trim();
  const parsedGuests = Number(String(guests ?? '').replace(/[^\d]/g, ''));
  const today = getLocalTodayIso();

  if (cleanName.length < 2) {
    errors.name = 'Please enter your full name (minimum 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number (starting with 6–9).';
  }

  if (!String(eventType || '').trim()) {
    errors.eventType = 'Please select an occasion.';
  } else if (eventType === 'Other' && cleanCustomEvent.length < 2) {
    errors.customEventType = 'Please specify your event or function name.';
  }

  if (!cleanDate) {
    errors.date = 'Please select your preferred event date.';
  } else if (cleanDate < today) {
    errors.date = 'Please choose today or an upcoming event date.';
  }

  if (!parsedGuests || Number.isNaN(parsedGuests) || parsedGuests < 1) {
    errors.guests = 'Please enter the expected guest count.';
  }

  if (!String(hallName || '').trim()) {
    errors.hall = 'Please select a preferred hall.';
  }

  if (slot !== undefined && !String(slot || '').trim()) {
    errors.slot = 'Please select a time slot.';
  }

  if (!String(menuTitle || '').trim()) {
    errors.menu = 'Please select a catering package.';
  }

  const errorKeys = Object.keys(errors);
  return {
    isValid: errorKeys.length === 0,
    errors,
    firstErrorKey: errorKeys[0] || null,
    cleanName,
    cleanPhone,
    parsedGuests,
    resolvedOccasion: eventType === 'Other' ? cleanCustomEvent : String(eventType || '').trim(),
  };
}

/**
 * Builds consistent WhatsApp text and Gmail compose subject/body payloads.
 */
export function buildEnquiryPayloads({
  name,
  phone,
  occasion,
  guests,
  hallLabel,
  date,
  slot,
  dietaryLabel,
  cateringLabel,
  notes,
}) {
  const lines = [
    `Host Name: ${name}`,
    `Mobile Number: +91 ${phone}`,
    `Occasion: ${occasion}`,
    `Expected Guests: ${guests} Pax`,
    `Selected Hall: ${hallLabel}`,
    `Preferred Date: ${date}`,
    ...(slot ? [`Time Slot: ${slot}`] : []),
    `Dietary Preference: ${dietaryLabel}`,
    `Preferred Catering: ${cateringLabel}`,
    ...(notes && notes.trim() ? [`Special Notes: ${notes.trim()}`] : []),
  ];

  const whatsAppMessage =
    `Namaste SS Convention Hall Management,\n\nI would like to inquire about booking my event:\n` +
    lines.map((l) => `• ${l}`).join('\n') +
    `\n\nPlease verify auspicious date availability and provide the complete quotation and package brochure. Thank you!`;

  const emailSubject = `Booking Enquiry: ${occasion} (${hallLabel}) - ${name}`;
  const emailBody =
    `Namaste SS Convention Hall Team,\n\n` +
    lines.join('\n') +
    `\n\nPlease confirm date availability and share the quotation.\nThank you!`;

  return {
    whatsAppMessage,
    whatsappUrl: `https://wa.me/${venueData.whatsappNumber || venueData.phones[0].raw}?text=${encodeURIComponent(whatsAppMessage)}`,
    gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(venueData.email)}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
    mailtoUrl: `mailto:${venueData.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
    emailSubject,
    emailBody,
  };
}

/**
 * Sends a copy of the validated booking enquiry to the venue Gmail via FormSubmit AJAX.
 * Non-blocking and fail-safe so WhatsApp redirection never stalls or breaks offline.
 */
export async function dispatchEnquiryEmail({
  name,
  phone,
  occasion,
  guests,
  hallLabel,
  date,
  slot,
  dietaryLabel,
  cateringLabel,
  notes,
  emailSubject,
}) {
  const recipient = venueData.email;
  if (!recipient || typeof fetch === 'undefined') return { ok: false, skipped: true };

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      keepalive: true,
      body: JSON.stringify({
        _subject: emailSubject,
        _template: 'table',
        _captcha: 'false',
        'Host Name': name,
        'Mobile Number': `+91 ${phone}`,
        'Occasion': occasion,
        'Expected Guests': `${guests} Pax`,
        'Selected Hall': hallLabel,
        'Preferred Date': date,
        'Time Slot': slot || 'Not specified',
        'Dietary Preference': dietaryLabel,
        'Preferred Catering': cateringLabel,
        'Special Notes': notes && notes.trim() ? notes.trim() : 'None',
      }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
