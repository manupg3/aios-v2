'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function WebLandingPagesPage() {
  return (
    <SubServicePage
      kickerKey="sub.landing.kicker"
      titleKey="sub.landing.title"
      subKey="sub.landing.sub"
      deliverablesKeys={['sub.landing.d1', 'sub.landing.d2', 'sub.landing.d3', 'sub.landing.d4']}
      industriesKeys={['industries.marketing', 'industries.realestate', 'industries.b2b', 'industries.fintech']}
    />
  );
}
