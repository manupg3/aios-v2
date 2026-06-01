'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function WebMobilePage() {
  return (
    <SubServicePage
      kickerKey="sub.mobile.kicker"
      titleKey="sub.mobile.title"
      subKey="sub.mobile.sub"
      deliverablesKeys={['sub.mobile.d1', 'sub.mobile.d2', 'sub.mobile.d3', 'sub.mobile.d4']}
      industriesKeys={['industries.ecom', 'industries.health', 'industries.fintech', 'industries.education']}
    />
  );
}
