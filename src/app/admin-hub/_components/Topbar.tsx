'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import s from '../admin-hub.module.css';

const LABELS: Record<string, string> = {
  'admin-hub': 'Aios Admin',
  clients: 'Clientes',
  projects: 'Proyectos',
  billing: 'Facturación',
  notifications: 'Notificaciones',
  analytics: 'Analíticas',
};

export function Topbar() {
  const path = usePathname() ?? '';
  const segments = path.split('/').filter(Boolean);

  const crumbs = segments.map((seg, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    const isLast = i === segments.length - 1;
    const label = LABELS[seg] ?? seg.replace(/[-_]/g, ' ');
    return { href, label, isLast };
  });

  return (
    <header className={s.topbar}>
      <nav className={s.topbarBreadcrumb}>
        {crumbs.map((c, i) => (
          <span key={c.href} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {i > 0 && <span className={s.topbarCrumbSep}>/</span>}
            {c.isLast ? (
              <span className={s.topbarCrumbActive}>{c.label}</span>
            ) : (
              <Link href={c.href} className={s.topbarCrumb}>{c.label}</Link>
            )}
          </span>
        ))}
      </nav>

      <div className={s.topbarSearch}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>
        <span>Buscar clientes, proyectos, facturas…</span>
        <span className={s.topbarKbd}>⌘K</span>
      </div>

      <Link href="/admin-hub/notifications" className={s.topbarAction}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        Nueva notificación
      </Link>
    </header>
  );
}
