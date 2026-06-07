'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import s from '../../admin-hub.module.css';
import { removeClient } from '../actions';

export function DeleteClientButton({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email: string | null;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const expected = email ?? name;
  const canDelete = confirm.trim().toLowerCase() === expected.trim().toLowerCase();

  const submit = () => {
    if (!canDelete || pending) return;
    setError(null);
    startTransition(async () => {
      const result = await removeClient(id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.replace('/clients');
      router.refresh();
    });
  };

  return (
    <>
      <button type="button" className={`${s.btn} ${s.btnDanger}`} onClick={() => setOpen(true)}>
        Borrar cliente
      </button>

      {open && (
        <div className={s.confirmOverlay} role="presentation">
          <div className={s.confirmDialog} role="dialog" aria-modal="true" aria-labelledby="delete-client-title">
            <div className={s.confirmHead}>
              <h2 id="delete-client-title">Borrar cliente</h2>
              <button
                type="button"
                className={s.drawerClose}
                onClick={() => {
                  setOpen(false);
                  setError(null);
                  setConfirm('');
                }}
                aria-label="Cerrar"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className={s.confirmText}>
              Esta acción elimina el cliente de Hub y de App: perfil, proyectos, suscripciones, facturas,
              solicitudes, bookings y accesos asociados. No se puede deshacer.
            </p>
            <label className={s.confirmField}>
              <span>Escribí {expected} para confirmar</span>
              <input
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                autoFocus
                className={s.confirmInput}
              />
            </label>
            {error && <p className={s.confirmError}>{error}</p>}
            <div className={s.confirmActions}>
              <button
                type="button"
                className={s.btn}
                disabled={pending}
                onClick={() => {
                  setOpen(false);
                  setError(null);
                  setConfirm('');
                }}
              >
                Cancelar
              </button>
              <button
                type="button"
                className={`${s.btn} ${s.btnDanger}`}
                disabled={!canDelete || pending}
                onClick={submit}
              >
                {pending ? 'Borrando...' : 'Borrar definitivamente'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
