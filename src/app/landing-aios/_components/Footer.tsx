'use client';

import Link from 'next/link';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

export default function Footer() {
  const t = useT();
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.footerCols}>
          <div className={s.footerBrand}>
            <div className={s.brand}>
              <span className={s.brandMark}>A</span>
              Aios <span className={s.brandSub}>STUDIO</span>
            </div>
            <p>{t('footer.brand.desc')}</p>
          </div>
          <div className={s.footerCol}>
            <h5>{t('footer.studio')}</h5>
            <Link href="/landing-aios/services">{t('footer.col.services')}</Link>
            <Link href="/landing-aios/pricing">{t('footer.col.pricing')}</Link>
            <Link href="/landing-aios/about">{t('footer.col.about')}</Link>
            <Link href="/landing-aios/contact">{t('footer.col.contact')}</Link>
          </div>
          <div className={s.footerCol}>
            <h5>{t('footer.products')}</h5>
            <Link href="/landing-new">{t('footer.col.pulse')}</Link>
            <a href="#">{t('footer.col.soon')}</a>
          </div>
          <div className={s.footerCol}>
            <h5>{t('footer.company')}</h5>
            <Link href="/landing-aios/about">{t('footer.col.about')}</Link>
            <a href="#">{t('footer.col.careers')}</a>
            <Link href="/landing-aios/contact">{t('footer.col.contact')}</Link>
          </div>
        </div>
        <div className={s.footerBar}>
          <span>© {new Date().getFullYear()} Aios. {t('footer.copy')}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--green)' }} />
            {t('footer.shipping')}
          </span>
        </div>
      </div>
    </footer>
  );
}
