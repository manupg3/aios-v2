'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ConsultingFractionalPage() {
  return (
    <SubServicePage
      kickerKey="sub.fractional.kicker"
      titleKey="sub.fractional.title"
      subKey="sub.fractional.sub"
      deliverablesKeys={['sub.fractional.d1', 'sub.fractional.d2', 'sub.fractional.d3', 'sub.fractional.d4']}
      industriesKeys={['industries.fintech', 'industries.b2b', 'industries.ecom', 'industries.health']}
    />
  );
}
