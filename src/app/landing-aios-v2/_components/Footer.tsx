'use client';

import s from '../landing-aios-v2.module.css';

const COLS = [
  {
    title: 'Servicios',
    links: [
      { label: 'Sitios web y e-commerce', href: '#servicios' },
      { label: 'Apps móviles',             href: '#servicios' },
      { label: 'Sistemas internos',        href: '#servicios' },
      { label: 'Automatizaciones',         href: '#servicios' },
      { label: 'Soluciones con IA',        href: '#servicios' },
      { label: 'Integraciones CRM/ERP',    href: '#servicios' },
    ],
  },
  {
    title: 'Cómo trabajamos',
    links: [
      { label: 'Diagnóstico',  href: '#proceso' },
      { label: 'Roadmap',      href: '#proceso' },
      { label: 'Construcción', href: '#proceso' },
      { label: 'Lanzamiento',  href: '#proceso' },
      { label: 'Mantenimiento',href: '#proceso' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Nosotros',     href: '#nosotros' },
      { label: 'Casos',        href: '#resultados' },
      { label: 'Industrias',   href: '#resultados' },
      { label: 'Empleo',       href: '#contacto' },
      { label: 'Contacto',     href: '#contacto' },
    ],
  },
  {
    title: 'Recursos',
    links: [
      { label: 'Blog',           href: '#' },
      { label: 'Guías',          href: '#' },
      { label: 'Calculadora ROI',href: '#' },
      { label: 'Newsletter',     href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.footerGrid}>
          <div className={s.footerBrand}>
            <span className={s.footerBrandMark} aria-hidden="true" />
            <p className={s.footerBrandTagline}>
              Equipo de producto y desarrollo. Software que ahorra horas, reduce errores y abre nuevos ingresos.
            </p>
          </div>

          {COLS.map((col) => (
            <nav key={col.title} className={s.footerCol} aria-label={col.title}>
              <h4 className={s.footerColTitle}>{col.title}</h4>
              {col.links.map((l) => (
                <a key={l.label} href={l.href} className={s.footerLink}>{l.label}</a>
              ))}
            </nav>
          ))}
        </div>

        <div className={s.footerBottom}>
          <span>© {new Date().getFullYear()} Aios. Todos los derechos reservados.</span>
          <div className={s.footerLegal}>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
