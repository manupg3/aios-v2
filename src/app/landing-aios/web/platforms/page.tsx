'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function WebPlatformsPage() {
  return (
    <SubServicePage
      kickerKey="sub.platforms.kicker"
      titleKey="sub.platforms.title"
      subKey="sub.platforms.sub"
      deliverablesKeys={['sub.platforms.d1', 'sub.platforms.d2', 'sub.platforms.d3', 'sub.platforms.d4']}
      industriesKeys={['industries.b2b', 'industries.ops', 'industries.fintech', 'industries.health']}
    />
  );
}
