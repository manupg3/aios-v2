'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function WebEcommercePage() {
  return (
    <SubServicePage
      kickerKey="sub.ecom.kicker"
      titleKey="sub.ecom.title"
      subKey="sub.ecom.sub"
      deliverablesKeys={['sub.ecom.d1', 'sub.ecom.d2', 'sub.ecom.d3', 'sub.ecom.d4']}
      industriesKeys={['industries.ecom', 'industries.marketing', 'industries.b2b', 'industries.education']}
    />
  );
}
