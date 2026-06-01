'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ConsultingAuditPage() {
  return (
    <SubServicePage
      kickerKey="sub.audit.kicker"
      titleKey="sub.audit.title"
      subKey="sub.audit.sub"
      deliverablesKeys={['sub.audit.d1', 'sub.audit.d2', 'sub.audit.d3', 'sub.audit.d4']}
      industriesKeys={['industries.ecom', 'industries.realestate', 'industries.health', 'industries.b2b']}
    />
  );
}
