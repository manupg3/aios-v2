'use client';
import { SubServicePage } from '../../_components/SubServicePage';

export default function ServicesProductsPage() {
  return (
    <SubServicePage
      kickerKey="sub.products.kicker"
      titleKey="sub.products.title"
      subKey="sub.products.sub"
      deliverablesKeys={['sub.products.d1', 'sub.products.d2', 'sub.products.d3', 'sub.products.d4']}
      industriesKeys={['industries.ecom', 'industries.fintech', 'industries.education', 'industries.health']}
    />
  );
}
