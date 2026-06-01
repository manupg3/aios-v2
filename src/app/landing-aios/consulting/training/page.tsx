'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ConsultingTrainingPage() {
  return (
    <SubServicePage
      kickerKey="sub.training.kicker"
      titleKey="sub.training.title"
      subKey="sub.training.sub"
      deliverablesKeys={['sub.training.d1', 'sub.training.d2', 'sub.training.d3', 'sub.training.d4']}
      industriesKeys={['industries.marketing', 'industries.ops', 'industries.education', 'industries.b2b']}
    />
  );
}
