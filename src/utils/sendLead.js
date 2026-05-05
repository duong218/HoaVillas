import emailjs from '@emailjs/browser';

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'SERVICE_ID';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'TEMPLATE_ID';
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'PUBLIC_KEY';
const SCRIPT_URL  = import.meta.env.VITE_GOOGLE_SCRIPT_URL || '';

/**
 * Validate phone number (9-11 digits after stripping formatting).
 */
export const isValidPhone = (phone) => {
  const cleaned = phone.replace(/[\s\-().+]/g, '');
  return /^\d{9,11}$/.test(cleaned);
};

/**
 * Validate email (optional, but must be valid if provided).
 */
export const isValidEmail = (email) => {
  if (!email || email.trim() === '') return true;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
};

/**
 * Send lead data via EmailJS and Google Sheets.
 * @param {{ name: string, phone: string, email?: string, villaType?: string, note?: string, source?: string }} formData
 * @returns {Promise<{ success: boolean, error?: any }>}
 */
export const sendLead = async (formData) => {
  const timestamp = new Date().toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
  });

  const payload = {
    ...formData,
    email: formData.email || 'Không có',
    villaType: formData.villaType || 'Chưa chọn',
    note: formData.note || '',
    source: formData.source || 'Website',
    timestamp,
  };

  console.log('[sendLead] Starting submission with payload:', payload);

  let emailSuccess = false;
  let sheetSuccess = false;

  // 1. Send to EmailJS
  try {
    if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY && SERVICE_ID !== 'SERVICE_ID') {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name:  payload.name,
          phone:      payload.phone,
          email:      payload.email,
          villa_type: payload.villaType,
          note:       payload.note,
          source:     payload.source,
          timestamp:  payload.timestamp,
        },
        PUBLIC_KEY,
      );
      emailSuccess = true;
      console.log('[sendLead] EmailJS sent successfully');
    }
  } catch (err) {
    console.error('[sendLead] EmailJS Error:', err);
  }

  // 2. Send to Google Sheets
  try {
    if (SCRIPT_URL) {
      // We use no-cors because Google Script returns a 302 redirect.
      // This will always resolve even if it's an opaque response.
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      sheetSuccess = true;
      console.log('[sendLead] Google Sheets request sent');
    }
  } catch (err) {
    console.error('[sendLead] Google Sheets Error:', err);
  }

  // Return success if at least Google Sheets or EmailJS worked
  // Since you said Google Sheets is receiving data, sheetSuccess will be true.
  if (emailSuccess || sheetSuccess) {
    return { success: true };
  }

  return { success: false, error: 'Cả hai dịch vụ đều không phản hồi' };
};
