import emailjs from '@emailjs/browser';

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'SERVICE_ID';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'TEMPLATE_ID';
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY   || 'PUBLIC_KEY';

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
 * Send lead data via EmailJS.
 * @param {{ name: string, phone: string, villaType?: string, note?: string, source?: string }} formData
 * @returns {Promise<{ success: boolean, error?: any }>}
 */
export const sendLead = async (formData) => {
  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name:  formData.name,
        phone:      formData.phone,
        email:      formData.email || 'Không có',
        villa_type: formData.villaType || 'Chưa chọn',
        note:       formData.note || '',
        source:     formData.source || 'Website',
        timestamp:  new Date().toLocaleString('vi-VN', {
          timeZone: 'Asia/Ho_Chi_Minh',
        }),
      },
      PUBLIC_KEY,
    );
    return { success: true };
  } catch (error) {
    console.error('[sendLead] EmailJS error:', error);
    return { success: false, error };
  }
};
