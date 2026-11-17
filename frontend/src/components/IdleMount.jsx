import { Suspense, useEffect, useState } from 'react';

/** Mount children after idle — keeps analytics/consent off the critical JS path. */
export default function IdleMount({ children, timeout = 4000 }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const run = () => setReady(true);
    if (typeof requestIdleCallback === 'function') {
      const id = requestIdleCallback(run, { timeout });
      return () => cancelIdleCallback(id);
    }
    const t = setTimeout(run, Math.min(timeout, 1500));
    return () => clearTimeout(t);
  }, [timeout]);

  if (!ready) return null;
  return <Suspense fallback={null}>{children}</Suspense>;
}