import { useOutletContext } from 'react-router-dom';
import AboutSection from '../components/AboutSection';
import TeamSection from '../components/TeamSection';
import BackingSection from '../components/BackingSection';
import PartnerBadges from '../components/PartnerBadges';
import LocalizedLink from '../components/LocalizedLink';
import usePageTitle from '../hooks/usePageTitle';

export default function AboutPage() {
  const { content } = useOutletContext();
  usePageTitle('About');

  return (
    <>
      <AboutSection about={content.about} company={content.company} />
      <TeamSection
        team={content.team}
        heading={{ eyebrow: 'Leadership', headline: 'Expert guidance for homeowners.' }}
      />
      <BackingSection backing={content.backing} heading={content.homeSections?.backing} />
      <PartnerBadges credentials={content.partnerCredentials} />
      <section><div className="wrap"><h2>Engineering &amp; diagnostics</h2><LocalizedLink className="btn btn--ghost" to="/engineering">Explore our approach →</LocalizedLink></div></section>
    </>
  );
}
