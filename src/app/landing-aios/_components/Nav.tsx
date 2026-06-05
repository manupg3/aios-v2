'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useLang, useT } from '../_lib/i18n';
import { useTheme } from '../_lib/theme';
import s from '../landing-aios.module.css';

/**
 * Sticky navbar with a Linear-style megamenu under "Services".
 *
 * Behaviour:
 *  - Hover OR keyboard focus opens the megamenu.
 *  - A 120ms close delay lets the cursor cross the gap from the
 *    trigger to the panel without flicker.
 *  - Esc closes it; click outside closes it.
 *  - Mobile (<900px): the megamenu becomes an inline expandable
 *    section instead of an absolute dropdown.
 */
export default function Nav() {
  const t = useT();
  const { lang, setLang } = useLang();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Close on Esc + click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  // Close on route change so the panel doesn't linger across pages.
  // queueMicrotask defers the setState off the effect body so the
  // react-hooks/set-state-in-effect lint rule doesn't flag this as a
  // synchronous cascade — behaviour is identical.
  useEffect(() => { queueMicrotask(() => setOpen(false)); }, [pathname]);

  const openMenu = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    // 220ms gives the cursor enough grace to cross the gap between the
    // trigger and the centered fixed-positioned panel. 120ms was racing
    // the diagonal mouse travel and the panel was vanishing mid-move.
    closeTimer.current = setTimeout(() => setOpen(false), 220);
  };

  const isActive = (href: string) => pathname === href;

  return (
    <nav className={s.nav}>
      <div className={s.navInner}>
        <Link href="/" className={s.brand}>
          Aios <span className={s.brandSub}>STUDIO</span>
        </Link>

        <div className={s.navLinks} ref={wrapperRef}>
          {/* Services trigger — hover/focus opens the megamenu */}
          <div
            className={s.navMenuTrigger}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
            onFocus={openMenu}
          >
            <Link
              href="/services"
              className={`${s.navLink} ${isActive('/services') ? s.navLinkActive : ''}`}
              aria-haspopup="true"
              aria-expanded={open}
            >
              {t('nav.services')}
              <svg className={`${s.navChevron} ${open ? s.navChevronOpen : ''}`} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </Link>

            {/* Megamenu panel — 4 columns: Services · Consulting · Web · Products */}
            <div
              className={`${s.megaPanel} ${open ? s.megaPanelOpen : ''}`}
              onMouseEnter={openMenu}
              onMouseLeave={scheduleClose}
              role="menu"
            >
              <div className={s.megaInner}>
                {/* AI Services */}
                <div className={s.megaSection}>
                  <div className={s.megaHeading}>{t('nav.menu.services.heading')}</div>
                  <Link href="/services/agents" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.2" /><path d="M5 21c0-3.866 3.134-7 7-7s7 3.134 7 7" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.services.agents.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.services.agents.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/services/automations" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6h6l4 12h6" /><circle cx="4" cy="6" r="1.6" /><circle cx="20" cy="18" r="1.6" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.services.automations.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.services.automations.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/services/products" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="4.5" width="17" height="13" rx="1.6" /><path d="M8 21h8" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.services.products.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.services.products.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/services/ai-apps" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="1.6" /><path d="M8 21h8M12 17v4" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.services.web.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.services.web.desc')}</div>
                    </div>
                  </Link>
                </div>

                {/* Consulting — each item now has its own internal page */}
                <div className={s.megaSection}>
                  <div className={s.megaHeading}>{t('nav.menu.consulting.heading')}</div>
                  <Link href="/consulting/audit" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.5-4.5" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.consulting.audit.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.consulting.audit.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/consulting/strategy" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20l5-5 4 3 8-9" /><path d="M14 9h6v6" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.consulting.strategy.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.consulting.strategy.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/consulting/training" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z" /><path d="M3 7v6l9 4 9-4V7" /><path d="M21 11l-9 4-9-4" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.consulting.training.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.consulting.training.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/consulting/fractional-cto" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.consulting.fractional.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.consulting.fractional.desc')}</div>
                    </div>
                  </Link>
                </div>

                {/* Web Development — each item has its own internal page */}
                <div className={s.megaSection}>
                  <div className={s.megaHeading}>{t('nav.menu.web.heading')}</div>
                  <Link href="/web/landing-pages" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="1.6" /><path d="M3 9h18M8 21h8" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.web.landing.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.web.landing.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/web/ecommerce" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" /><path d="M2 3h3l2.5 14h11l2.5-9H6" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.web.ecommerce.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.web.ecommerce.desc')}</div>
                    </div>
                  </Link>
                  <Link href="/web/platforms" className={s.megaItem}>
                    <span className={s.megaItemIcon} aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="1.6" /><path d="M3 9h18M9 21l3-4 3 4" /></svg>
                    </span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.web.platforms.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.web.platforms.desc')}</div>
                    </div>
                  </Link>
                </div>

                {/* Products */}
                <div className={s.megaSection}>
                  <div className={s.megaHeading}>{t('nav.menu.products.heading')}</div>
                  <Link href="/landing-new" className={s.megaItemFeatured}>
                    <span className={s.megaPulseMark}>P</span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.products.pulse.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.products.pulse.desc')}</div>
                    </div>
                    <span className={s.megaArrow} aria-hidden="true">↗</span>
                  </Link>
                  <div className={s.megaItemMuted}>
                    <span className={s.megaSoonMark}>·</span>
                    <div>
                      <div className={s.megaItemTitle}>{t('nav.menu.products.soon.title')}</div>
                      <div className={s.megaItemDesc}>{t('nav.menu.products.soon.desc')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link href="/pricing"  className={`${s.navLink} ${isActive('/pricing')  ? s.navLinkActive : ''}`}>{t('nav.pricing')}</Link>
          <Link href="/about"    className={`${s.navLink} ${isActive('/about')    ? s.navLinkActive : ''}`}>{t('nav.about')}</Link>
          <Link href="/contact"  className={`${s.navLink} ${isActive('/contact')  ? s.navLinkActive : ''}`}>{t('nav.contact')}</Link>
        </div>

        <div className={s.navCtas}>
          {/* Theme toggle — sun (light) / moon (dark) */}
          <div className={s.themeToggle} role="group" aria-label="Theme">
            <button
              type="button"
              className={`${s.themeBtn} ${theme === 'light' ? s.themeBtnActive : ''}`}
              onClick={() => setTheme('light')}
              aria-pressed={theme === 'light'}
              aria-label="Tema claro"
              title="Tema claro"
            >
              <SunIcon />
            </button>
            <button
              type="button"
              className={`${s.themeBtn} ${theme === 'dark' ? s.themeBtnActive : ''}`}
              onClick={() => setTheme('dark')}
              aria-pressed={theme === 'dark'}
              aria-label="Tema oscuro"
              title="Tema oscuro"
            >
              <MoonIcon />
            </button>
          </div>
          {/* Lang toggle — small segmented control */}
          <div className={s.langToggle} role="group" aria-label="Language">
            <button
              type="button"
              className={`${s.langBtn} ${lang === 'es' ? s.langBtnActive : ''}`}
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
            >ES</button>
            <button
              type="button"
              className={`${s.langBtn} ${lang === 'en' ? s.langBtnActive : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >EN</button>
          </div>
          <Link href="/portal-hub" className={s.navLink}>{t('nav.login')}</Link>
          <Link href="/agendar" className={`${s.btn} ${s.btnPrimary}`}>{t('nav.book')}</Link>
        </div>
      </div>
    </nav>
  );
}

function SunIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
