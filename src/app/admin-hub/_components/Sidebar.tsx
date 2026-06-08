'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogoutButton } from '@/components/auth/LogoutButton';
import { logout } from '../_lib/auth-actions';
import s from '../admin-hub.module.css';

type Item = {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
};

const ICON = {
  home: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  clients: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  projects: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>
  ),
  billing: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 5H3a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/><path d="M2 10h20"/></svg>
  ),
  consultations: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  ),
  requests: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>
  ),
  leads: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3Z"/><path d="M8 13c1.66 0 3-1.34 3-3S9.66 7 8 7s-3 1.34-3 3 1.34 3 3 3Z"/><path d="M2 21a6 6 0 0 1 12 0"/><path d="M14 21a5 5 0 0 1 8 0"/></svg>
  ),
  notifications: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
  ),
  analytics: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  ),
  settings: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  team: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  logins: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
  ),
  referrals: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
  ),
};

export function Sidebar({
  counts,
  user,
}: {
  counts: { clients: number; projects: number; billing: number; consultations: number; notifications: number; leads: number; requests: number };
  user?: { name: string; email: string; initials: string };
}) {
  const path = usePathname() ?? '';

  const workspace: Item[] = [
    { href: '/', label: 'Overview', icon: ICON.home },
  ];

  const management: Item[] = [
    { href: '/clients', label: 'Clientes', icon: ICON.clients, badge: counts.clients },
    { href: '/leads', label: 'Leads', icon: ICON.leads, badge: counts.leads },
    { href: '/requests', label: 'Solicitudes', icon: ICON.requests, badge: counts.requests },
    { href: '/projects', label: 'Proyectos', icon: ICON.projects, badge: counts.projects },
    { href: '/consultations', label: 'Consultorías', icon: ICON.consultations, badge: counts.consultations },
    { href: '/billing', label: 'Facturación', icon: ICON.billing, badge: counts.billing },
  ];

  const ops: Item[] = [
    { href: '/notifications', label: 'Notificaciones', icon: ICON.notifications, badge: counts.notifications },
    { href: '/analytics', label: 'Analíticas', icon: ICON.analytics },
    { href: '/referrals', label: 'Referidos', icon: ICON.referrals },
    { href: '/logins', label: 'Logins clientes', icon: ICON.logins },
    { href: '/team', label: 'Equipo', icon: ICON.team },
  ];

  const isActive = (href: string) =>
    href === '/' ? path === '/' : path.startsWith(href);

  const renderLink = (it: Item) => (
    <Link
      key={it.href}
      href={it.href}
      className={`${s.sidebarLink} ${isActive(it.href) ? s.sidebarLinkActive : ''}`}
    >
      <span className={s.sidebarLinkIcon}>{it.icon}</span>
      <span>{it.label}</span>
      {it.badge !== undefined && <span className={s.sidebarLinkBadge}>{it.badge}</span>}
    </Link>
  );

  return (
    <aside className={s.sidebar}>
      <Link href="/" className={s.sidebarBrand}>
        <span className={s.sidebarBrandMark} />
        <span className={s.sidebarBrandName}>Aios</span>
        <span className={s.sidebarBrandTag}>Admin</span>
      </Link>

      <div className={s.sidebarSection}>Workspace</div>
      {workspace.map(renderLink)}

      <div className={s.sidebarSection}>Gestión</div>
      {management.map(renderLink)}

      <div className={s.sidebarSection}>Operaciones</div>
      {ops.map(renderLink)}

      <div className={s.sidebarFooter}>
        <div className={s.sidebarUser}>
          <div className={s.sidebarAvatar}>{user?.initials ?? 'MA'}</div>
          <div className={s.sidebarUserMeta}>
            <span className={s.sidebarUserName}>{user?.name ?? 'Manu A.'}</span>
            <span className={s.sidebarUserMail}>{user?.email ?? 'admin@aios.studio'}</span>
          </div>
          <LogoutButton action={logout} className={s.sidebarLogout} label="Salir" />
        </div>
      </div>
    </aside>
  );
}
