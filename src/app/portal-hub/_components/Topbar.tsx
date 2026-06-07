'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import s from '../portal-hub.module.css';
import { useTheme } from './ThemeShell';
import type { Notification } from '../../admin-hub/_lib/types';
import { fmtRelative } from '../../admin-hub/_lib/format';
import { resolveNotificationHref } from '../_lib/notification-routing';

type DrawerKind = 'updates' | 'notifications';

const LABELS: Record<string, string> = {
  'portal-hub': 'Mi Portal',
  services: 'Mis servicios',
  subscriptions: 'Suscripciones',
  requests: 'Solicitudes',
  billing: 'Facturación',
  catalog: 'Catálogo Aios',
  profile: 'Perfil',
  referrals: 'Referidos',
  partners: 'Partners',
  'case-studies': 'Casos de éxito',
  'roi-calculator': 'Calculadora de retorno',
  consulting: 'Consultoría gratuita',
};

const DRAWER_META: Record<DrawerKind, { title: string; emptyText: string }> = {
  updates: {
    title: 'Actualizaciones',
    emptyText: 'Sin novedades de tus proyectos por ahora.',
  },
  notifications: {
    title: 'Notificaciones',
    emptyText: 'Sin notificaciones nuevas.',
  },
};

export function Topbar({
  updates,
  notifications,
}: {
  updates: Notification[];
  notifications: Notification[];
}) {
  const { theme, setTheme } = useTheme();
  const path = usePathname() ?? '';
  const [openDrawer, setOpenDrawer] = useState<DrawerKind | null>(null);

  const segments = path.split('/').filter(Boolean);
  // Synthetic root crumb so the dashboard ("/") always shows "Mi Portal"
  // and deeper pages get a clickable parent.
  const root = { href: '/', label: 'Mi Portal', isLast: segments.length === 0 };
  const childCrumbs = segments.map((seg, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    const isLast = i === segments.length - 1;
    const label = LABELS[seg] ?? seg.replace(/[-_]/g, ' ');
    return { href, label, isLast };
  });
  const crumbs = [root, ...childCrumbs];

  useEffect(() => {
    if (!openDrawer) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenDrawer(null); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [openDrawer]);

  const drawerItems = openDrawer === 'updates' ? updates : openDrawer === 'notifications' ? notifications : [];

  return (
    <>
      <header className={s.topbar}>
        <nav className={s.topbarCrumbs}>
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

        <div className={s.topbarRight}>
          <div className={s.themeToggle} role="radiogroup" aria-label="Tema">
            <button
              type="button"
              className={`${s.themeBtn} ${theme === 'light' ? s.themeBtnActive : ''}`}
              onClick={() => setTheme('light')}
              aria-label="Tema claro"
              aria-pressed={theme === 'light'}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
              </svg>
            </button>
            <button
              type="button"
              className={`${s.themeBtn} ${theme === 'dark' ? s.themeBtnActive : ''}`}
              onClick={() => setTheme('dark')}
              aria-label="Tema oscuro"
              aria-pressed={theme === 'dark'}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            </button>
          </div>

          <button
            type="button"
            className={s.topbarPill}
            aria-label={`Actualizaciones${updates.length > 0 ? ` · ${updates.length} sin leer` : ''}`}
            aria-expanded={openDrawer === 'updates'}
            onClick={() => setOpenDrawer('updates')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 11 18-5v12L3 14v-3z"/>
              <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>
            </svg>
            <span>Actualizaciones</span>
            {updates.length > 0 && <span className={s.topbarPillBadge}>{updates.length}</span>}
          </button>

          <button
            type="button"
            className={s.topbarNotif}
            aria-label={`Notificaciones${notifications.length > 0 ? ` · ${notifications.length} sin leer` : ''}`}
            aria-expanded={openDrawer === 'notifications'}
            onClick={() => setOpenDrawer('notifications')}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            {notifications.length > 0 && <span className={s.topbarNotifDot} />}
          </button>
        </div>
      </header>

      {openDrawer && (
        <Drawer
          title={DRAWER_META[openDrawer].title}
          emptyText={DRAWER_META[openDrawer].emptyText}
          items={drawerItems}
          onClose={() => setOpenDrawer(null)}
        />
      )}
    </>
  );
}

function Drawer({
  title,
  emptyText,
  items,
  onClose,
}: {
  title: string;
  emptyText: string;
  items: Notification[];
  onClose: () => void;
}) {
  return (
    <>
      <div className={s.drawerOverlay} onClick={onClose} aria-hidden="true" />
      <aside
        className={s.drawerPanel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className={s.drawerHead}>
          <div>
            <h2 className={s.drawerTitle}>{title}</h2>
            <div className={s.drawerSub}>
              {items.length === 0
                ? emptyText
                : `${items.length} ${items.length === 1 ? 'mensaje' : 'mensajes'}`}
            </div>
          </div>
          <button
            type="button"
            className={s.drawerClose}
            onClick={onClose}
            aria-label="Cerrar"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className={s.drawerBody}>
          {items.length === 0 ? (
            <div className={s.drawerEmpty}>{emptyText}</div>
          ) : (
            items.map((n) => <DrawerItem key={n.id} item={n} onClose={onClose} />)
          )}
        </div>

        <div className={s.drawerFoot}>
          <button type="button" className={s.btnGhost}>Marcar todas como leídas</button>
          <span className={s.muted}>{items.length} totales</span>
        </div>
      </aside>
    </>
  );
}

function DrawerItem({ item, onClose }: { item: Notification; onClose: () => void }) {
  const href = resolveNotificationHref(item);
  const content = (
    <>
      <span className={s.drawerItemDot} />
      <div className={s.drawerItemBody}>
        <div className={s.drawerItemTitle}>{item.title}</div>
        <div className={s.drawerItemText}>{item.body}</div>
        <div className={s.drawerItemMeta}>
          <span>{fmtRelative(item.sentAt ?? item.createdAt)}</span>
          <span style={{ color: 'var(--text-4)' }}>·</span>
          <span>{item.channel === 'in_app' ? 'In-app' : 'Email'}</span>
        </div>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={s.drawerItem} onClick={onClose}>
        {content}
      </Link>
    );
  }

  return <div className={s.drawerItem}>{content}</div>;
}
