'use client';

import { useActionState } from 'react';
import s from '../portal-hub.module.css';
import { updateProfile } from '../_lib/profile-actions';
import { profileInitialState, type ProfileFormState } from '@/lib/db/profile-schema';
import type { Profile } from '@/lib/db/types';

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, formAction, pending] = useActionState<ProfileFormState, FormData>(
    updateProfile,
    profileInitialState,
  );

  const fieldErrors = !state.ok ? state.fieldErrors ?? {} : {};
  const formError = !state.ok ? state.formError : undefined;
  const okMessage = state.ok ? state.message : undefined;

  return (
    <form action={formAction}>
      <div className={s.formGroup}>
        <label className={s.formLabel}>Nombre legal</label>
        <input
          className={s.formInput}
          name="company_name"
          defaultValue={profile?.company_name ?? ''}
          placeholder="Tu empresa S.A."
        />
        {fieldErrors.company_name && <span style={fieldErrStyle}>{fieldErrors.company_name}</span>}
      </div>

      <div className={s.formGroup}>
        <label className={s.formLabel}>Industria</label>
        <input
          className={s.formInput}
          name="industry"
          defaultValue={profile?.industry ?? ''}
          placeholder="Retail, SaaS, Salud…"
        />
        {fieldErrors.industry && <span style={fieldErrStyle}>{fieldErrors.industry}</span>}
      </div>

      <div className={s.formRow}>
        <div className={s.formGroup}>
          <label className={s.formLabel}>Nombre</label>
          <input
            className={s.formInput}
            name="first_name"
            defaultValue={profile?.first_name ?? ''}
          />
          {fieldErrors.first_name && <span style={fieldErrStyle}>{fieldErrors.first_name}</span>}
        </div>
        <div className={s.formGroup}>
          <label className={s.formLabel}>Apellido</label>
          <input
            className={s.formInput}
            name="last_name"
            defaultValue={profile?.last_name ?? ''}
          />
          {fieldErrors.last_name && <span style={fieldErrStyle}>{fieldErrors.last_name}</span>}
        </div>
      </div>

      <div className={s.formGroup}>
        <label className={s.formLabel}>Email de contacto</label>
        <input
          type="email"
          className={s.formInput}
          name="contact_email"
          defaultValue={profile?.contact_email ?? ''}
          placeholder="contacto@empresa.com"
        />
        {fieldErrors.contact_email && <span style={fieldErrStyle}>{fieldErrors.contact_email}</span>}
      </div>

      <div className={s.formRow}>
        <div className={s.formGroup}>
          <label className={s.formLabel}>Teléfono</label>
          <input
            className={s.formInput}
            name="phone"
            defaultValue={profile?.phone ?? ''}
            placeholder="+54 11 …"
          />
          {fieldErrors.phone && <span style={fieldErrStyle}>{fieldErrors.phone}</span>}
        </div>
        <div className={s.formGroup}>
          <label className={s.formLabel}>País</label>
          <input
            className={s.formInput}
            name="country"
            defaultValue={profile?.country ?? ''}
            placeholder="Argentina"
          />
          {fieldErrors.country && <span style={fieldErrStyle}>{fieldErrors.country}</span>}
        </div>
      </div>

      {formError && <div style={msgStyle('error')}>{formError}</div>}
      {okMessage && <div style={msgStyle('ok')}>{okMessage}</div>}

      <div className={s.formActions}>
        <button type="reset" className={s.btn} disabled={pending}>
          Cancelar
        </button>
        <button type="submit" className={`${s.btn} ${s.btnPrimary}`} disabled={pending}>
          {pending ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </form>
  );
}

const fieldErrStyle: React.CSSProperties = {
  display: 'block',
  marginTop: 4,
  fontSize: 11,
  color: 'var(--pink)',
};

function msgStyle(kind: 'ok' | 'error'): React.CSSProperties {
  return {
    marginTop: 10,
    padding: '8px 12px',
    borderRadius: 6,
    fontSize: 12,
    border: '1px solid',
    color: kind === 'ok' ? 'var(--green)' : 'var(--pink)',
    borderColor: kind === 'ok' ? 'rgba(76,183,130,0.35)' : 'rgba(235,87,87,0.35)',
    background: kind === 'ok' ? 'rgba(76,183,130,0.1)' : 'rgba(235,87,87,0.1)',
  };
}
