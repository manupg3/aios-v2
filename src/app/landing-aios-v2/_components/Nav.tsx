'use client';

import Link from 'next/link';
import s from '../landing-aios-v2.module.css';

const LINKS = [
  { href: '#servicios',  label: 'Servicios'  },
  { href: '#proceso',    label: 'Proceso'    },
  { href: '#resultados', label: 'Resultados' },
  { href: '#nosotros',   label: 'Nosotros'   },
  { href: '#contacto',   label: 'Contacto'   },
];

export default function Nav() {
  return (
    <header className={s.nav}>
      <div className={s.navInner}>
        <Link href="/landing-aios-v2" className={s.navBrand}>
          <span className={s.navBrandMark} aria-hidden="true" />
          Aios
        </Link>

        <nav className={s.navLinks} aria-label="Principal">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={s.navLink}>{l.label}</a>
          ))}
        </nav>

        <div className={s.navRight}>
          <a href="#contacto" className={s.navLogin}>Diagnóstico gratis</a>
          <span className={s.navDivider} aria-hidden="true" />
          <a href="#contacto" className={s.navCta}>Hablemos</a>
        </div>
      </div>
    </header>
  );
}
