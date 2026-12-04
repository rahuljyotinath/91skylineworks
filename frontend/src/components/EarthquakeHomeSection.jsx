import { useMemo, useState } from 'react';
import LocalizedLink from './LocalizedLink';
import useEarthquakes from '../hooks/useEarthquakes';
import useInView from '../hooks/useInView';
import EarthquakeList from './EarthquakeList';
import './Earthquakes.css';

export default function EarthquakeHomeSection({ copy = {}, limit = 5 }) {
  const [selectedId, setSelectedId] = useState(null);
  const [sectionRef, inView] = useInView({ rootMargin: '120px 0px' });
  const { events, loading, error, fetchedAt } = useEarthquakes('ne', {
    enabled: inView,
  });
  const items = useMemo(() => events.slice(0, limit), [events, limit]);

  return (
    <div className="earthquake-home" ref={sectionRef}>
      {copy.homeIntro && <p className="earthquake-home-intro">{copy.homeIntro}</p>}
      {!inView ? (
        <div className="earthquake-status">Scroll to load recent tremors…</div>
      ) : loading && items.length === 0 ? (
        <div className="earthquake-status">Loading recent tremors near Guwahati…</div>
      ) : error && items.length === 0 ? (
        <div className="earthquake-status is-error">Feed offline: {error}</div>
      ) : (
        <div className="earthquake-home-layout earthquake-home-layout--list-only">
          <EarthquakeList
            events={items}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
      )}
      {fetchedAt && <p className="earthquake-meta">USGS feed retrieved {new Date(fetchedAt).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})} IST</p>}
      {copy.disclaimer && <p className="earthquake-disclaimer">{copy.disclaimer}</p>}
      <div className="page-preview-link">
        <LocalizedLink to="/earthquakes" className="btn btn--ghost">
          View full seismic map <span className="arrow">→</span>
        </LocalizedLink>
      </div>
    </div>
  );
}
