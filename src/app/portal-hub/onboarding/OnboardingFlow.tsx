'use client';

import { useState, useTransition } from 'react';
import s from './onboarding.module.css';
import { completeOnboarding } from '../_lib/onboarding-actions';
import {
  onboardingSchema,
  type OnboardingFieldErrors,
  type OnboardingInput,
} from '@/lib/db/onboarding-schema';

type DraftValues = {
  first_name: string;
  last_name: string;
  company_name: string;
  industry: string;
  country: string;
  phone: string;
  contact_email: string;
};

type Props = {
  initial: Partial<DraftValues>;
  loginEmail: string;
};

const TOTAL_STEPS = 4;

const STEP_FIELDS: Record<number, (keyof OnboardingInput)[]> = {
  0: ['first_name', 'last_name'],
  1: ['company_name', 'industry'],
  2: ['country', 'phone'],
};

export function OnboardingFlow({ initial, loginEmail }: Props) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<DraftValues>({
    first_name: initial.first_name ?? '',
    last_name: initial.last_name ?? '',
    company_name: initial.company_name ?? '',
    industry: initial.industry ?? '',
    country: initial.country ?? '',
    phone: initial.phone ?? '',
    contact_email: initial.contact_email ?? loginEmail ?? '',
  });
  const [errors, setErrors] = useState<OnboardingFieldErrors>({});
  const [formError, setFormError] = useState<string | undefined>(undefined);
  const [pending, startTransition] = useTransition();

  const set = (k: keyof DraftValues) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const validateStep = (current: number): boolean => {
    const partial = onboardingSchema.safeParse(values);
    const onStepFields = STEP_FIELDS[current] ?? [];
    if (partial.success) {
      setErrors({});
      return true;
    }
    const next: OnboardingFieldErrors = {};
    for (const issue of partial.error.issues) {
      const key = issue.path[0] as keyof OnboardingInput;
      if (onStepFields.includes(key) && !next[key]) {
        next[key] = issue.message;
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const onBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = () => {
    const fd = new FormData();
    for (const [k, v] of Object.entries(values)) {
      fd.set(k, v);
    }
    startTransition(async () => {
      const result = await completeOnboarding({ ok: false }, fd);
      if (!result.ok) {
        setErrors(result.fieldErrors ?? {});
        setFormError(result.formError);
        // jump back to first step that has an error
        for (let i = 0; i < TOTAL_STEPS - 1; i++) {
          const stepKeys = STEP_FIELDS[i] ?? [];
          if (stepKeys.some((k) => result.fieldErrors?.[k])) {
            setStep(i);
            return;
          }
        }
      }
    });
  };

  return (
    <div className={s.shell}>
      <div className={s.card}>
        <div className={s.header}>
          <div className={s.brand} aria-label="Aios">A</div>
          <span className={s.tagLine}>Aios · Onboarding</span>
          <div className={s.progress} aria-label={`Paso ${step + 1} de ${TOTAL_STEPS}`}>
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <span
                key={i}
                className={
                  i < step ? `${s.dot} ${s.dotDone}` : i === step ? `${s.dot} ${s.dotActive}` : s.dot
                }
              />
            ))}
          </div>
        </div>

        <div className={s.body}>
          {step === 0 && (
            <>
              <div className={s.titleBlock}>
                <h1 className={s.title}>¿Cómo te llamamos?</h1>
                <p className={s.sub}>Empezamos por lo más simple. Estos datos se ven en tu perfil.</p>
              </div>
              <div className={s.fields}>
                <div className={s.fieldRow}>
                  <div className={s.field}>
                    <label className={s.label} htmlFor="first_name">Nombre</label>
                    <input
                      id="first_name"
                      type="text"
                      autoComplete="given-name"
                      className={`${s.input} ${errors.first_name ? s.inputError : ''}`}
                      value={values.first_name}
                      onChange={set('first_name')}
                      autoFocus
                    />
                    {errors.first_name && <span className={s.fieldError}>{errors.first_name}</span>}
                  </div>
                  <div className={s.field}>
                    <label className={s.label} htmlFor="last_name">Apellido</label>
                    <input
                      id="last_name"
                      type="text"
                      autoComplete="family-name"
                      className={`${s.input} ${errors.last_name ? s.inputError : ''}`}
                      value={values.last_name}
                      onChange={set('last_name')}
                    />
                    {errors.last_name && <span className={s.fieldError}>{errors.last_name}</span>}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className={s.titleBlock}>
                <h1 className={s.title}>Tu empresa</h1>
                <p className={s.sub}>
                  Esto nos ayuda a entender el contexto antes de tu primera consultoría.
                </p>
              </div>
              <div className={s.fields}>
                <div className={s.field}>
                  <label className={s.label} htmlFor="company_name">Nombre de la empresa</label>
                  <input
                    id="company_name"
                    type="text"
                    autoComplete="organization"
                    className={`${s.input} ${errors.company_name ? s.inputError : ''}`}
                    value={values.company_name}
                    onChange={set('company_name')}
                    placeholder="Tu empresa S.A."
                    autoFocus
                  />
                  {errors.company_name && <span className={s.fieldError}>{errors.company_name}</span>}
                </div>
                <div className={s.field}>
                  <label className={s.label} htmlFor="industry">Industria</label>
                  <input
                    id="industry"
                    type="text"
                    className={`${s.input} ${errors.industry ? s.inputError : ''}`}
                    value={values.industry}
                    onChange={set('industry')}
                    placeholder="Retail, SaaS, Salud…"
                  />
                  {errors.industry && <span className={s.fieldError}>{errors.industry}</span>}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className={s.titleBlock}>
                <h1 className={s.title}>¿Desde dónde nos escribís?</h1>
                <p className={s.sub}>
                  Lo usamos para mostrar la moneda local y coordinar reuniones.
                </p>
              </div>
              <div className={s.fields}>
                <div className={s.fieldRow}>
                  <div className={s.field}>
                    <label className={s.label} htmlFor="country">País</label>
                    <input
                      id="country"
                      type="text"
                      autoComplete="country-name"
                      className={`${s.input} ${errors.country ? s.inputError : ''}`}
                      value={values.country}
                      onChange={set('country')}
                      placeholder="Argentina"
                      autoFocus
                    />
                    {errors.country && <span className={s.fieldError}>{errors.country}</span>}
                  </div>
                  <div className={s.field}>
                    <label className={s.label} htmlFor="phone">
                      Teléfono <span style={{ color: 'var(--text-4)', fontWeight: 400 }}>(opcional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      className={`${s.input} ${errors.phone ? s.inputError : ''}`}
                      value={values.phone}
                      onChange={set('phone')}
                      placeholder="+54 11 …"
                    />
                    {errors.phone && <span className={s.fieldError}>{errors.phone}</span>}
                  </div>
                </div>
                <div className={s.field}>
                  <label className={s.label} htmlFor="contact_email">
                    Email de contacto <span style={{ color: 'var(--text-4)', fontWeight: 400 }}>(opcional)</span>
                  </label>
                  <input
                    id="contact_email"
                    type="email"
                    autoComplete="email"
                    className={`${s.input} ${errors.contact_email ? s.inputError : ''}`}
                    value={values.contact_email}
                    onChange={set('contact_email')}
                    placeholder={loginEmail}
                  />
                  {errors.contact_email && <span className={s.fieldError}>{errors.contact_email}</span>}
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className={s.welcomeIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className={s.titleBlock} style={{ textAlign: 'center' }}>
                <h1 className={s.title}>Listo, {values.first_name || 'crack'} 🎉</h1>
                <p className={s.sub}>
                  Tu cuenta está activa. Ahora te llevamos al portal — desde acá vas a ver tus servicios,
                  proyectos y facturación.
                </p>
              </div>

              <div className={s.giftCard}>
                <div className={s.giftIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 12 20 22 4 22 4 12" />
                    <rect x="2" y="7" width="20" height="5" />
                    <line x1="12" y1="22" x2="12" y2="7" />
                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                  </svg>
                </div>
                <div className={s.giftBody}>
                  <span className={s.giftTitle}>Tu consultoría gratis está activa</span>
                  <span className={s.giftSub}>
                    Activamos una sesión de consultoría sin costo. La vas a ver en "Mis servicios"
                    para coordinar el primer encuentro con el equipo Aios.
                  </span>
                </div>
              </div>
            </>
          )}

          {formError && <div className={s.formError}>{formError}</div>}
        </div>

        <div className={s.actions}>
          <button
            type="button"
            className={s.btn}
            onClick={onBack}
            disabled={step === 0 || pending}
          >
            Atrás
          </button>
          <div className={s.spacer} />
          {step < TOTAL_STEPS - 1 ? (
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary}`}
              onClick={onNext}
              disabled={pending}
            >
              Siguiente
            </button>
          ) : (
            <button
              type="button"
              className={`${s.btn} ${s.btnPrimary}`}
              onClick={onSubmit}
              disabled={pending}
            >
              {pending ? 'Guardando…' : 'Ir al portal'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
