'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ServicesAiAppsPage() {
  return (
    <SubServicePage
      kickerKey="sub.aiapps.kicker"
      titleKey="sub.aiapps.title"
      subKey="sub.aiapps.sub"
      deliverablesKeys={['sub.aiapps.d1', 'sub.aiapps.d2', 'sub.aiapps.d3', 'sub.aiapps.d4']}
      industriesKeys={['industries.marketing', 'industries.ecom', 'industries.education', 'industries.b2b']}
    />
  );
}
