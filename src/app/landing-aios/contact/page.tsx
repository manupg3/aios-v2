'use client';

import { useState } from 'react';
import { Reveal } from '../_components/Reveal';
import { useT } from '../_lib/i18n';
import s from '../landing-aios.module.css';

export default function ContactPage() {
  const t = useT();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errMsg, setErrMsg] = useState<string>('');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      company: String(fd.get('company') || ''),
      role: String(fd.get('role') || ''),
      budget: String(fd.get('budget') || ''),
      message: String(fd.get('message') || ''),
      website: String(fd.get('website') || ''),
    };
    setStatus('sending');
    setErrMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrMsg(data.error || 'Send failed');
        return;
      }
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
      setErrMsg('Network error');
    }
  };

  const submitted = status === 'sent';

  const expect = [
    { t: t('contact.expect.s1.t'), d: t('contact.expect.s1.d') },
    { t: t('contact.expect.s2.t'), d: t('contact.expect.s2.d') },
    { t: t('contact.expect.s3.t'), d: t('contact.expect.s3.d') },
    { t: t('contact.expect.s4.t'), d: t('contact.expect.s4.d') },
  ];

  const faqs = [
    { q: t('contact.faq.q1'), a: t('contact.faq.a1') },
    { q: t('contact.faq.q2'), a: t('contact.faq.a2') },
    { q: t('contact.faq.q3'), a: t('contact.faq.a3') },
  ];

  return (
    <>
      <section className={`${s.pageHero} ${s.gridBg}`}>
        <div className={s.container}>
          <div className={s.pageHeroInner}>
            <Reveal>
              <div className={s.pageHeroEyebrow}>{t('contact.page.eyebrow')}</div>
              <h1 className={s.pageHeroTitle}>{t('contact.page.title')}</h1>
              <p className={s.pageHeroSub}>{t('contact.page.sub')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className={s.section} style={{ borderTop: 'none', paddingTop: 32 }}>
        <div className={s.container}>
          <div className={s.contactGrid}>
            <Reveal>
              <form className={s.contactForm} onSubmit={onSubmit} noValidate>
                {/* Honeypot — kept off-screen but reachable by bots. */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                  <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>
                <div className={s.contactFormHead}>
                  <span className={s.contactFormBadge}>
                    <span className={s.contactFormBadgeDot} />
                    {t('contact.expect.s1.t')}
                  </span>
                </div>

                <div className={s.formRow}>
                  <div className={s.formField}>
                    <label className={s.formLabel} htmlFor="name">{t('contact.form.name')}</label>
                    <input id="name" name="name" className={s.formInput} required autoComplete="name" />
                  </div>
                  <div className={s.formField}>
                    <label className={s.formLabel} htmlFor="email">{t('contact.form.email')}</label>
                    <input id="email" name="email" type="email" className={s.formInput} required autoComplete="email" />
                  </div>
                </div>

                <div className={s.formRow}>
                  <div className={s.formField}>
                    <label className={s.formLabel} htmlFor="company">{t('contact.form.company')}</label>
                    <input id="company" name="company" className={s.formInput} autoComplete="organization" />
                  </div>
                  <div className={s.formField}>
                    <label className={s.formLabel} htmlFor="role">{t('contact.form.role')}</label>
                    <input id="role" name="role" className={s.formInput} placeholder={t('contact.form.placeholderRole')} />
                  </div>
                </div>

                <div className={s.formField}>
                  <label className={s.formLabel} htmlFor="budget">{t('contact.form.budget')}</label>
                  <select id="budget" name="budget" className={s.formInput} defaultValue="">
                    <option value="" disabled>{t('contact.form.budget.opt0')}</option>
                    <option>{t('contact.form.budget.opt1')}</option>
                    <option>{t('contact.form.budget.opt2')}</option>
                    <option>{t('contact.form.budget.opt3')}</option>
                    <option>{t('contact.form.budget.opt4')}</option>
                  </select>
                </div>

                <div className={s.formField}>
                  <label className={s.formLabel} htmlFor="message">{t('contact.form.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    className={s.formTextarea}
                    placeholder={t('contact.form.placeholderMsg')}
                    required
                  />
                </div>

                <div className={s.contactFormFoot}>
                  <button
                    type="submit"
                    className={`${s.btn} ${s.btnPrimary}`}
                    disabled={status === 'sending' || submitted}
                  >
                    {status === 'sending'
                      ? '…'
                      : submitted
                        ? t('contact.form.submitted')
                        : t('contact.form.submit')}
                  </button>
                  <p className={s.formNote}>
                    {status === 'error' ? errMsg : t('contact.form.note')}
                  </p>
                </div>
              </form>
            </Reveal>

            <Reveal delay={120}>
              <div className={s.contactSide}>
                <div className={s.contactInfo}>
                  <span className={s.contactInfoTitle}>{t('contact.info.title')}</span>
                  <a className={s.contactInfoEmail} href={`mailto:${t('contact.info.email')}`}>
                    {t('contact.info.email')}
                  </a>
                  <div className={s.contactSocials}>
                    <a href="https://cal.com/" target="_blank" rel="noreferrer" className={s.contactSocial}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
                      {t('contact.cta.calendar')}
                    </a>
                    <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className={s.contactSocial}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                      {t('contact.cta.linkedin')}
                    </a>
                  </div>
                </div>

                <div className={s.contactExpect}>
                  <div className={s.contactExpectTitle}>{t('contact.expect.title')}</div>
                  <ol className={s.contactExpectList}>
                    {expect.map((e, i) => (
                      <li key={i} className={s.contactExpectItem}>
                        <span className={s.contactExpectNum}>{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <div className={s.contactExpectName}>{e.t}</div>
                          <div className={s.contactExpectDesc}>{e.d}</div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className={s.contactFaq}>
              <div className={s.contactFaqTitle}>{t('contact.faq.title')}</div>
              <div className={s.contactFaqGrid}>
                {faqs.map((f, i) => (
                  <div key={i} className={s.contactFaqItem}>
                    <div className={s.contactFaqQ}>{f.q}</div>
                    <div className={s.contactFaqA}>{f.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
