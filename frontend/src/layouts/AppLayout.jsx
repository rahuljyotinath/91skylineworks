import { lazy } from 'react';
import { Outlet,useLocation } from 'react-router-dom';
import {useEffect} from 'react';
import Header from '../components/Header';
import SiteFooter from '../components/SiteFooter';
import WhatsAppCTA from '../components/WhatsAppCTA';
import ConsentBanner from '../components/ConsentBanner';
import CfWebAnalytics from '../components/CfWebAnalytics';
import GtmLoader from '../components/GtmLoader';
import IdleMount from '../components/IdleMount';
import useContent from '../hooks/useContent';
import { LocaleProvider } from '../context/LocaleContext';

const FloatingContactFab = lazy(() => import('../components/FloatingContactFab'));

export default function AppLayout({ locale = 'en' }) {
  const { content, error, loading } = useContent(locale);
  const {pathname}=useLocation();
  useEffect(()=>{const meta=window.__ROUTE_META__?.[pathname.replace(/\/+$/,'')||'/'];if(!meta)return;document.querySelector('meta[name="description"]')?.setAttribute('content',meta.description);document.querySelector('link[rel="canonical"]')?.setAttribute('href',meta.canonical);document.querySelector('meta[property="og:url"]')?.setAttribute('content',meta.canonical);document.querySelector('meta[property="og:description"]')?.setAttribute('content',meta.description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',meta.title);},[pathname]);

  if (loading) {
    return <div className="loading-screen">[ INITIALIZING DIGITAL TERMINAL... ]</div>;
  }

  if (error || !content) {
    return (
      <div className="error-screen">
        <p>Content array offline: {error}</p>
        <p style={{ marginTop: '1rem', color: 'var(--muted)', fontSize: '.85rem' }}>
          Start MariaDB (docker compose up -d) and API (cd backend && npm run dev)
        </p>
      </div>
    );
  }

  return (
    <LocaleProvider locale={locale}>
      <GtmLoader />
      <CfWebAnalytics />
      <Header content={content} locale={locale} />
      <main>
        <Outlet context={{ content, locale }} />
      </main>
      <SiteFooter content={content} />
      <WhatsAppCTA content={content} />
      <ConsentBanner />
      <IdleMount timeout={2500}>
        <FloatingContactFab contact={content.contact} />
      </IdleMount>
    </LocaleProvider>
  );
}
