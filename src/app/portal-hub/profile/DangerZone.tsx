'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import s from './danger-zone.module.css';
import { deleteAccount, type DeleteAccountState } from '../_lib/profile-actions';

const initial: DeleteAccountState = { ok: false };

export function DangerZone({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState<DeleteAccountState, FormData>(
    deleteAccount,
    initial,
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && !pending) setOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [open, pending]);

  const formError = !state.ok ? state.formError : undefined;

  return (
    <>
      <div className={s.card}>
        <div className={s.head}>
          <h2 className={s.title}>Zona peligrosa</h2>
          <p className={s.sub}>
            Eliminar tu cuenta es irreversible. Perdés acceso al portal y se borran tus datos
            (perfil, suscripciones, proyectos y facturación).
          </p>
        </div>
        <div className={s.foot}>
          <button type="button" className={s.dangerBtn} onClick={() => setOpen(true)}>
            Eliminar mi cuenta
          </button>
        </div>
      </div>

      {open && (
        <div
          className={s.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="danger-modal-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !pending) setOpen(false);
          }}
        >
          <div className={s.modal}>
            <div className={s.modalIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </div>
            <div className={s.modalHead}>
              <h2 className={s.modalTitle} id="danger-modal-title">
                Eliminar cuenta
              </h2>
              <p className={s.modalSub}>
                Esto borra tu cuenta y todos tus datos de Aios. No se puede deshacer.
              </p>
            </div>

            <ul className={s.warningList}>
              <li className={s.warningItem}>
                <span className={s.warningDot} />
                <span>Se eliminan tu perfil, suscripciones y proyectos asociados.</span>
              </li>
              <li className={s.warningItem}>
                <span className={s.warningDot} />
                <span>Las facturas pendientes dejan de ser cobrables desde el portal.</span>
              </li>
              <li className={s.warningItem}>
                <span className={s.warningDot} />
                <span>Vas a tener que crear una nueva cuenta si querés volver.</span>
              </li>
            </ul>

            <form action={formAction} className={s.modalForm}>
              <label className={s.modalLabel} htmlFor="confirm">
                Escribí <span className={s.emailBadge}>{email}</span> para confirmar:
              </label>
              <input
                ref={inputRef}
                id="confirm"
                name="confirm"
                type="email"
                autoComplete="off"
                className={s.modalInput}
                placeholder={email}
                disabled={pending}
                required
              />
              {formError && <div className={s.formError}>{formError}</div>}

              <div className={s.modalActions}>
                <button
                  type="button"
                  className={s.cancelBtn}
                  onClick={() => setOpen(false)}
                  disabled={pending}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`${s.dangerBtn} ${s.dangerBtnSolid}`}
                  disabled={pending}
                >
                  {pending ? 'Eliminando…' : 'Eliminar cuenta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
