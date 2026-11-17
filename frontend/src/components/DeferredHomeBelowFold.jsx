import { createElement, useEffect, useState } from 'react';
import useInView from '../hooks/useInView';

/** Below-fold home UI: load chunk only after near-viewport + idle (keeps CSS off critical path). */
export default function DeferredHomeBelowFold({ content, hs }) {
  const [ref, inView] = useInView({ rootMargin: '0px 0px 120px 0px' });
  const [BelowFold, setBelowFold] = useState(null);

  useEffect(() => {
    if (!inView || BelowFold) return;
    const load = () => {
      import('../pages/HomePageBelowFold').then((mod) => setBelowFold(() => mod.default));
    };
    if (typeof requestIdleCallback === 'function') {
      const id = requestIdleCallback(load, { timeout: 4500 });
      return () => cancelIdleCallback(id);
    }
    const t = setTimeout(load, 1800);
    return () => clearTimeout(t);
  }, [inView, BelowFold]);

  return (
    <div ref={ref} className="deferred-viewport" style={BelowFold ? undefined : { minHeight: '24rem' }}>
      {BelowFold ? createElement(BelowFold, { content, hs }) : null}
    </div>
  );
}