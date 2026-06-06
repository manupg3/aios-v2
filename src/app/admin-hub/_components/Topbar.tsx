'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import s from '../admin-hub.module.css';
import type { AdminSearchItem } from '@/lib/db/admin-hub';

const LABELS: Record<string, string> = {
  'admin-hub': 'Aios Admin',
  clients: 'Clientes',
  projects: 'Proyectos',
  billing: 'Facturación',
  notifications: 'Notificaciones',
  analytics: 'Analíticas',
  leads: 'Leads',
  requests: 'Solicitudes',
  team: 'Equipo',
};

export function Topbar({ items }: { items: AdminSearchItem[] }) {
  const path = usePathname() ?? '';
  const segments = path.split('/').filter(Boolean);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const crumbs = segments.map((seg, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');
    const isLast = i === segments.length - 1;
    const label = LABELS[seg] ?? seg.replace(/[-_]/g, ' ');
    return { href, label, isLast };
  });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const source = q
      ? items.filter((item) =>
          `${item.title} ${item.subtitle} ${item.type}`.toLowerCase().includes(q),
        )
      : items;
    return source.slice(0, 8);
  }, [items, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      if (isShortcut) {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      }
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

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

      <div className={s.topbarSearchWrap}>
        <button
          type="button"
          className={s.topbarSearch}
          onClick={() => {
            setOpen(true);
            requestAnimationFrame(() => inputRef.current?.focus());
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <span>Buscar clientes, proyectos, facturas…</span>
          <span className={s.topbarKbd}>⌘K</span>
        </button>

        {open && (
          <>
            <button type="button" className={s.searchBackdrop} aria-label="Cerrar buscador" onClick={() => setOpen(false)} />
            <div className={s.searchPopover} role="dialog" aria-label="Buscar en Admin Hub">
              <div className={s.searchInputRow}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
                </svg>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar por nombre, email, factura, proyecto..."
                  className={s.searchInput}
                />
              </div>
              <div className={s.searchResults}>
                {results.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={s.searchResult}
                    onClick={() => setOpen(false)}
                  >
                    <span className={s.searchResultType}>{item.type}</span>
                    <span className={s.searchResultText}>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                  </Link>
                ))}
                {results.length === 0 && (
                  <div className={s.searchEmpty}>Sin resultados para esta búsqueda.</div>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      <Link href="/notifications" className={s.topbarAction}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
        Nueva notificación
      </Link>
    </header>
  );
}
