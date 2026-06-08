'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { logout } from '../_lib/auth-actions';
import s from '../portal-hub.module.css';

type Item = { href: string; label: string; icon: React.ReactNode };

const ICON = {
  home: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  services: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>,
  subscriptions: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9"/><polyline points="21 4 21 10 15 10"/></svg>,
  billing: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/><path d="M2 10h20"/></svg>,
  requests: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>,
  catalog: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
  profile: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  roi: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 16l3-3 2 2 3-4"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="8" r="1"/></svg>,
  cases: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><polyline points="14 3 14 8 19 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>,
  consult: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  referrals: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
};

export function Sidebar({ clientName, clientEmail }: { clientName: string; clientEmail: string }) {
  const path = usePathname() ?? '';

  const main: Item[] = [
    { href: '/', label: 'Dashboard', icon: ICON.home },
    { href: '/services', label: 'Mis servicios', icon: ICON.services },
    { href: '/subscriptions', label: 'Suscripciones', icon: ICON.subscriptions },
    { href: '/requests', label: 'Solicitudes', icon: ICON.requests },
    { href: '/billing', label: 'Facturación', icon: ICON.billing },
  ];
  const discover: Item[] = [
    { href: '/catalog', label: 'Catálogo Aios', icon: ICON.catalog },
  ];
  const resources: Item[] = [
    { href: '/portal-hub/roi-calculator', label: 'Calculadora de retorno', icon: ICON.roi },
    { href: '/portal-hub/case-studies', label: 'Casos de éxito', icon: ICON.cases },
    { href: '/portal-hub/consulting', label: 'Consultoría gratuita', icon: ICON.consult },
  ];
  const account: Item[] = [
    { href: '/referrals', label: 'Referidos', icon: ICON.referrals },
    { href: '/profile', label: 'Perfil', icon: ICON.profile },
  ];

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href);

  const initials = clientName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  const renderLink = (it: Item) => (
    <Link
      key={it.href}
      href={it.href}
      className={`${s.sidebarLink} ${isActive(it.href) ? s.sidebarLinkActive : ''}`}
    >
      <span className={s.sidebarLinkIcon}>{it.icon}</span>
      <span>{it.label}</span>
    </Link>
  );

  return (
    <aside className={s.sidebar}>
      <Link href="/" className={s.sidebarBrand}>
        <span className={s.sidebarBrandMark} />
        <span className={s.sidebarBrandName}>Aios</span>
        <span className={s.sidebarBrandTag}>Portal</span>
      </Link>

      <div className={s.sidebarSection}>Mi cuenta</div>
      {main.map(renderLink)}

      <div className={s.sidebarSection}>Descubrir</div>
      {discover.map(renderLink)}

      <div className={s.sidebarSection}>Recursos</div>
      {resources.map(renderLink)}

      <div className={s.sidebarSection}>Perfil</div>
      {account.map(renderLink)}

      <div className={s.sidebarFooter}>
        <div className={s.sidebarUser}>
          <div className={s.sidebarAvatar}>{initials}</div>
          <div className={s.sidebarUserMeta}>
            <span className={s.sidebarUserName}>{clientName}</span>
            <span className={s.sidebarUserMail}>{clientEmail}</span>
          </div>
          <LogoutButton action={logout} className={s.sidebarLogout} label="Salir" />
        </div>
      </div>
    </aside>
  );
}
