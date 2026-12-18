import { useEffect, useState } from 'react';
import { trackEvent } from '../utils/analytics';
import { recordingConsent, RECORDING_CONSENT_KEY, CONSENT_CHANGE_EVENT, OPEN_CONSENT_EVENT } from '../utils/clarity';

const STORAGE_KEY = '91sw_consent';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Ask again once so existing visitors see the new recording disclosure.
    if (!recordingConsent()) setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  const setConsent = (granted) => {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? 'granted' : 'denied');
      localStorage.setItem(RECORDING_CONSENT_KEY, granted ? 'granted' : 'denied');
    } catch {
      // Without a persisted decision, the recording loader fails closed.
      setVisible(false);
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'consent_update',
      analytics_storage: granted ? 'granted' : 'denied',
      ad_storage: granted ? 'granted' : 'denied',
      ad_user_data: granted ? 'granted' : 'denied',
      ad_personalization: granted ? 'granted' : 'denied',
    });
    trackEvent('consent_choice', { consent: granted ? 'accept' : 'reject' });
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="consent-banner" role="dialog" aria-label="Cookie consent">
      <div className="wrap consent-banner-inner">
        <p>
          We use analytics cookies and Microsoft Clarity session recordings (clicks, mouse movements and scrolling) to understand website usage and improve our service. Reject to disable session recording.
        </p>
        <div className="consent-banner-actions">
          <button type="button" className="btn-conversion btn-conversion--call" onClick={() => setConsent(false)}>
            Reject
          </button>
          <button type="button" className="btn-conversion btn-conversion--inspection" onClick={() => setConsent(true)}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
