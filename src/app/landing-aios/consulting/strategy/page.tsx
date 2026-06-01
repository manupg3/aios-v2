'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ConsultingStrategyPage() {
  return (
    <SubServicePage
      kickerKey="sub.strategy.kicker"
      titleKey="sub.strategy.title"
      subKey="sub.strategy.sub"
      deliverablesKeys={['sub.strategy.d1', 'sub.strategy.d2', 'sub.strategy.d3', 'sub.strategy.d4']}
      industriesKeys={['industries.fintech', 'industries.b2b', 'industries.ops', 'industries.education']}
    />
  );
}
