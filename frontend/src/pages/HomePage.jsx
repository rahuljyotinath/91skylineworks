import { useOutletContext } from 'react-router-dom';
import LocalizedLink from '../components/LocalizedLink';
import HeroLanding from '../components/HeroLanding';
import StatsBar from '../components/StatsBar';
import ProblemGrid from '../components/ProblemGrid';
import DoctorPositioning from '../components/DoctorPositioning';
import DeferredHomeBelowFold from '../components/DeferredHomeBelowFold';
import usePageTitle from '../hooks/usePageTitle';

export default function HomePage() {
  const { content } = useOutletContext();
  const hs = content.homeSections || {};

  usePageTitle(content.meta?.title || 'Structural Repair Guwahati', '');

  return (
    <>
      <HeroLanding hero={content.hero} company={content.company} />
      <StatsBar stats={content.stats} />
      {hs.problemGrid && (
        <ProblemGrid
          grid={content.homeProblemGrid}
          categories={content.problemCategories}
          problems={content.problems}
          limit={6}
        />
      )}
      {hs.doctorPositioning && <DoctorPositioning data={content.doctorPositioning} showCta={false} />}
      <section className="local-seo-links">
        <div className="wrap">
          <p className="local-seo-links-label">Popular in Guwahati</p>
          <ul>
            <li><LocalizedLink to="/estimate">Estimate repair costs</LocalizedLink></li>
            <li><LocalizedLink to="/engineering">Engineering &amp; diagnostics</LocalizedLink></li>
            <li>
              <LocalizedLink to="/guwahati/waterproofing">Waterproofing in Guwahati</LocalizedLink>
            </li>
            <li>
              <LocalizedLink to="/guwahati/building-crack-repair">Building crack repair in Guwahati</LocalizedLink>
            </li>
            <li>
              <LocalizedLink to="/services/retrofitting">Building retrofitting in Guwahati</LocalizedLink>
            </li>
          </ul>
        </div>
      </section>
      <DeferredHomeBelowFold content={content} hs={hs} />
    </>
  );
}
