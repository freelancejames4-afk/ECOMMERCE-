/* ==========================================================================
   PayLTR E-commerce Partner Offer — Configuration Constants
   Do NOT modify the endpoint, booking, guide, legal, or tracking constants.
   ========================================================================== */

export const N8N_WEBHOOK_URL =
  'https://n8n-production-36bf0e29.up.railway.app/webhook/payltr-offer-lead';
export const BOOKING_URL =
  'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2BDyl6BbZUue_w6zb0T-70NchiQLkUYSJTHeGV9MMaiSe5fhrflj9ogFi2HsU3upRTceijLjwi';
export const GUIDE_URL = './guide-ecommerce.pdf';
export const GUIDE_URL_ECOM = './guide-ecommerce.pdf';
export const PRIVACY_URL = 'https://payltr.eu/privacybeleid/';
export const COOKIE_URL = 'https://payltr.eu/cookiebeleid/';
export const PARTNER_AGREEMENT_URL = 'https://payltr.eu/partners/agreement';
export const LINKEDIN_PARTNER_ID = '';
export const GA4_ID = 'G-RN2531S9RY';

export const SEGMENT = 'ecommerce' as const;
export const LANG_STORAGE_KEY = 'payltr_lang';
export const CONSENT_STORAGE_KEY = 'payltr_cookie_consent';

export function isConfiguredValue(value: string, placeholderToken?: string): boolean {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (placeholderToken && trimmed.indexOf(placeholderToken) !== -1) return false;
  if (trimmed.indexOf('PASTE_') !== -1) return false;
  return true;
}

export function isRealWebUrl(value: string, placeholderToken?: string): boolean {
  if (!isConfiguredValue(value, placeholderToken)) return false;
  return /^(https?:\/\/|\/|\.\/).+/i.test(value.trim());
}
