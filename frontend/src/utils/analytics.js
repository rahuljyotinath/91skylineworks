const GA4_ID = 'G-QXV35C4QCV';
const CONSENT_KEY = '91sw_consent';
// Sent straight to GA4. The GTM container only holds the Google tag, so plain dataLayer events reach nothing.
const GA4_EVENTS = new Set(['generate_lead', 'click_phone', 'click_whatsapp', 'click_email']);

function analyticsAllowed() {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'granted';
  } catch {
    return false;
  }
}

function gtag() {
  // Google's tag only recognises a real `arguments` object, not an array.
  window.dataLayer.push(arguments);
}

export function trackEvent(name, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...params });
  if (GA4_EVENTS.has(name) && analyticsAllowed()) {
    gtag('event', name, { ...params, send_to: GA4_ID });
  }
}

export function trackLead(formName, extra = {}) {
  trackEvent('generate_lead', { form_name: formName, ...extra });
}

export function contactEventForHref(href) {
  const value = String(href || '');
  if (value.startsWith('tel:')) return 'click_phone';
  if (value.startsWith('mailto:')) return 'click_email';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(value)) return 'click_whatsapp';
  return null;
}

/** One listener covers every call, WhatsApp and email link, including ones added later. */
export function initContactTracking(doc = document) {
  const onClick = (event) => {
    const link = event.target?.closest?.('a[href]');
    const name = contactEventForHref(link?.getAttribute('href'));
    if (name) trackEvent(name, { page_path: window.location.pathname });
  };
  doc.addEventListener('click', onClick, true);
  return () => doc.removeEventListener('click', onClick, true);
}

export function telHref(phone) {
  return `tel:${String(phone || '').replace(/[^0-9+]/g, '')}`;
}

export function whatsappHref(number, message) {
  const digits = String(number || '').replace(/\D/g, '');
  const text = encodeURIComponent(message || "Hi, I have a building issue I'd like inspected");
  return `https://wa.me/${digits}?text=${text}`;
}
