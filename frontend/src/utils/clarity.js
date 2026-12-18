// Microsoft Clarity is loaded only on the public production site, after explicit
// consent to session recording. This is a public project identifier, not a secret.
export const RECORDING_CONSENT_KEY = '91sw_recording_consent';
export const CONSENT_CHANGE_EVENT = '91sw_consent_change';
export const OPEN_CONSENT_EVENT = '91sw_open_consent';
const SCRIPT_ID = '91sw-clarity-script';
const PROJECT_ID = 'zutcqig3vq';

export function recordingConsent(win = window) {
  try {
    return win.localStorage.getItem(RECORDING_CONSENT_KEY);
  } catch {
    return null;
  }
}

export function initClarity(win = window, doc = document) {
  if (win.location.hostname !== '91skylineworks.com') return () => {};

  function syncConsent() {
    const existing = doc.getElementById(SCRIPT_ID);
    if (recordingConsent(win) !== 'granted') {
      if (existing) {
        win.clarity?.('consentv2', { analytics_Storage: 'denied', ad_Storage: 'denied' });
        // Clarity's denied-cookie mode can still collect cookieless analytics.
        // Reload without its script to stop future behavioral data collection.
        win.location.reload();
      }
      return;
    }
    if (existing) return;

    // Use the vendor's asynchronous queue, sending consent before loading.
    win.clarity = win.clarity || function () {
      (win.clarity.q = win.clarity.q || []).push(arguments);
    };
    win.clarity('consentv2', { analytics_Storage: 'granted', ad_Storage: 'denied' });

    const script = doc.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/' + PROJECT_ID;
    doc.head.appendChild(script);
  }

  const onStorage = (event) => {
    if (event.key === RECORDING_CONSENT_KEY || event.key === null) syncConsent();
  };
  win.addEventListener(CONSENT_CHANGE_EVENT, syncConsent);
  win.addEventListener('storage', onStorage);
  syncConsent();

  return () => {
    win.removeEventListener(CONSENT_CHANGE_EVENT, syncConsent);
    win.removeEventListener('storage', onStorage);
  };
}
