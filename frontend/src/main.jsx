import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/global.css';
import './styles/landing.css';
import './styles/conversion-cta.css';
import App from './App.jsx';
import { initClarity } from './utils/clarity';
import { initContactTracking } from './utils/analytics';

initClarity();
initContactTracking();

const MONO_FACE_ID = 'deferred-mono-font';

function loadDeferredMonoFont() {
  if (document.getElementById(MONO_FACE_ID)) return;
  const style = document.createElement('style');
  style.id = MONO_FACE_ID;
  style.textContent = `@font-face{font-family:'Spline Sans Mono';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/spline-mono-400.woff2') format('woff2');}`;
  document.head.appendChild(style);
}

function Root() {
  useEffect(() => {
    document.body.classList.add('app-ready');
    const run = () => loadDeferredMonoFont();
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(run, { timeout: 3500 });
    } else {
      setTimeout(run, 800);
    }
  }, []);

  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
