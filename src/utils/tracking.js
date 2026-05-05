/**
 * Tracking utility — multi-channel event helpers.
 * All pixel IDs live in index.html <head> snippets.
 * Conversion labels come from .env → VITE_GOOGLE_ADS_CONVERSION_LABEL.
 */

export const trackEvent = {
  // ─── Facebook Pixel ──────────────────────────────────
  fbLead: () => window.fbq?.('track', 'Lead'),
  fbContact: () => window.fbq?.('track', 'Contact'),
  fbViewContent: (params) => window.fbq?.('track', 'ViewContent', params),
  fbSchedule: () => window.fbq?.('track', 'Schedule'),

  // ─── TikTok Pixel ───────────────────────────────────
  ttLead: () => window.ttq?.track('SubmitForm'),
  ttContact: () => window.ttq?.track('Contact'),
  ttViewContent: () => window.ttq?.track('ViewContent'),

  // ─── Google Ads Conversion ──────────────────────────
  googleLead: () =>
    window.gtag?.('event', 'conversion', {
      send_to: `${import.meta.env.VITE_GOOGLE_ADS_ID || 'AW-XXXXXXXXXX'}/${
        import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL || 'XXXXXXXXXXXXXXXX'
      }`,
    }),

  // ─── GA4 Custom Events ──────────────────────────────
  ga4Event: (name, params = {}) => window.gtag?.('event', name, params),

  // ─── Combo: fire all lead events at once ────────────
  allLead: () => {
    trackEvent.fbLead();
    trackEvent.ttLead();
    trackEvent.googleLead();
    trackEvent.ga4Event('generate_lead', { event_category: 'form' });
  },

  // ─── Combo: fire all contact events ─────────────────
  allContact: () => {
    trackEvent.fbContact();
    trackEvent.ttContact();
    trackEvent.ga4Event('contact_click', { event_category: 'engagement' });
  },
};
