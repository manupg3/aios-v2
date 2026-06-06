'use client';

import { useState, useTransition } from 'react';
import s from '../admin-hub.module.css';
import type { TeamMemberWithRules } from '@/lib/db/bookings';
import { addTeamMember, toggleTeamMemberActive, saveAvailabilityRules, type RuleInput } from './actions';

const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export function TeamManager({ members }: { members: TeamMemberWithRules[] }) {
  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <AddMemberForm />
      {members.length === 0 ? (
        <div className={s.panel} style={{ padding: 28, textAlign: 'center', color: 'var(--text-3)' }}>
          Todavía no hay integrantes cargados.
        </div>
      ) : (
        members.map((m) => <MemberCard key={m.id} member={m} />)
      )}
    </div>
  );
}

function AddMemberForm() {
  const [pending, startTransition] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const handleSubmit = (form: FormData) => {
    setErr(null);
    startTransition(async () => {
      const result = await addTeamMember(form);
      if (!result.ok) {
        setErr(result.error);
      } else {
        setOpen(false);
      }
    });
  };

  if (!open) {
    return (
      <div>
        <button className={`${s.btn}`} onClick={() => setOpen(true)}>+ Agregar integrante</button>
      </div>
    );
  }

  return (
    <form
      action={handleSubmit}
      className={s.panel}
      style={{ padding: 18, display: 'grid', gap: 12 }}
    >
      <h2 className={s.panelTitle} style={{ margin: 0 }}>Nuevo integrante</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
        <Input name="name" label="Nombre" placeholder="Manu Pena" required />
        <Input name="email" label="Email" placeholder="manu@aios.studio" required type="email" />
        <Input name="role" label="Rol (opcional)" placeholder="Founder" />
      </div>
      {err && <p style={{ fontSize: 12, color: 'var(--pink, #eb5757)', margin: 0 }}>{err}</p>}
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" disabled={pending} className={`${s.btn}`} style={{ background: 'var(--accent)', color: 'white', borderColor: 'transparent' }}>
          {pending ? 'Guardando…' : 'Guardar'}
        </button>
        <button type="button" disabled={pending} className={s.btn} onClick={() => { setOpen(false); setErr(null); }}>
          Cancelar
        </button>
      </div>
    </form>
  );
}

function Input({
  name,
  label,
  ...rest
}: { name: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-3)' }}>
        {label}
      </span>
      <input
        name={name}
        {...rest}
        style={{
          background: 'var(--bg)',
          border: '1px solid var(--border)',
          borderRadius: 6,
          padding: '8px 10px',
          fontSize: 13,
          color: 'var(--text)',
        }}
      />
    </label>
  );
}

function MemberCard({ member }: { member: TeamMemberWithRules }) {
  const [pending, startTransition] = useTransition();
  const [editingRules, setEditingRules] = useState(false);
  const [rules, setRules] = useState<RuleInput[]>(() =>
    member.rules.map((r) => ({
      day_of_week: r.day_of_week,
      start_time: r.start_time.slice(0, 5),
      end_time: r.end_time.slice(0, 5),
      slot_minutes: r.slot_minutes,
    })),
  );
  const [err, setErr] = useState<string | null>(null);
  const visibleRules = uniqueRules(member.rules);

  const toggle = () => {
    startTransition(async () => {
      const result = await toggleTeamMemberActive(member.id, !member.active);
      if (!result.ok) setErr(result.error);
    });
  };

  const persistRules = () => {
    setErr(null);
    startTransition(async () => {
      const result = await saveAvailabilityRules(member.id, rules);
      if (!result.ok) {
        setErr(result.error);
      } else {
        setEditingRules(false);
      }
    });
  };

  return (
    <div className={s.panel} style={{ padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
        <div>
          <h2 className={s.panelTitle} style={{ margin: 0, fontSize: 15 }}>{member.name}</h2>
          <p className={s.panelSub} style={{ margin: '2px 0 0' }}>
            {member.email}{member.role ? ` · ${member.role}` : ''}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span
            style={{
              fontSize: 11,
              padding: '3px 10px',
              borderRadius: 999,
              background: member.active ? 'rgba(76, 183, 130, 0.15)' : 'rgba(0,0,0,0.05)',
              color: member.active ? 'var(--green, #4cb782)' : 'var(--text-3)',
            }}
          >
            {member.active ? 'Activo' : 'Inactivo'}
          </span>
          <button className={s.btn} disabled={pending} onClick={toggle}>
            {member.active ? 'Desactivar' : 'Activar'}
          </button>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <h3 style={{ fontSize: 12, margin: 0, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Disponibilidad
          </h3>
          {!editingRules ? (
            <button className={s.btn} onClick={() => setEditingRules(true)}>Editar</button>
          ) : (
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className={s.btn}
                disabled={pending}
                onClick={persistRules}
                style={{ background: 'var(--accent)', color: 'white', borderColor: 'transparent' }}
              >
                {pending ? 'Guardando…' : 'Guardar'}
              </button>
              <button
                className={s.btn}
                disabled={pending}
                onClick={() => {
                  setEditingRules(false);
                  setErr(null);
                  setRules(member.rules.map((r) => ({
                    day_of_week: r.day_of_week,
                    start_time: r.start_time.slice(0, 5),
                    end_time: r.end_time.slice(0, 5),
                    slot_minutes: r.slot_minutes,
                  })));
                }}
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        {editingRules ? (
          <RulesEditor rules={rules} setRules={setRules} />
        ) : visibleRules.length === 0 ? (
          <p style={{ fontSize: 12.5, color: 'var(--text-3)', margin: 0 }}>
            Sin ventanas configuradas. El integrante no aparece en el booking.
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
            {visibleRules.map((rule) => (
              <div
                key={`${rule.day_of_week}-${rule.start_time}-${rule.end_time}-${rule.slot_minutes}`}
                style={{
                  display: 'grid',
                  gap: 3,
                  padding: '10px 12px',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  background: 'var(--surface-2)',
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>
                  {DAY_NAMES[rule.day_of_week]}
                </span>
                <span className={s.muted} style={{ fontSize: 12 }}>
                  {rule.start_time.slice(0, 5)}–{rule.end_time.slice(0, 5)} · {rule.slot_minutes} min
                </span>
              </div>
            ))}
          </div>
        )}

        {err && <p style={{ fontSize: 12, color: 'var(--pink, #eb5757)', marginTop: 10 }}>{err}</p>}
      </div>
    </div>
  );
}

function uniqueRules(rules: TeamMemberWithRules['rules']) {
  const map = new Map<string, TeamMemberWithRules['rules'][number]>();
  for (const rule of rules) {
    const key = `${rule.day_of_week}-${rule.start_time.slice(0, 5)}-${rule.end_time.slice(0, 5)}-${rule.slot_minutes}`;
    if (!map.has(key)) map.set(key, rule);
  }
  return Array.from(map.values()).sort(
    (a, b) => a.day_of_week - b.day_of_week || a.start_time.localeCompare(b.start_time),
  );
}

function RulesEditor({
  rules,
  setRules,
}: {
  rules: RuleInput[];
  setRules: (r: RuleInput[]) => void;
}) {
  const addRule = () => {
    setRules([
      ...rules,
      { day_of_week: 1, start_time: '10:00', end_time: '18:00', slot_minutes: 60 },
    ]);
  };

  const update = (index: number, patch: Partial<RuleInput>) => {
    setRules(rules.map((r, i) => (i === index ? { ...r, ...patch } : r)));
  };

  const remove = (index: number) => {
    setRules(rules.filter((_, i) => i !== index));
  };

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {rules.map((r, i) => (
        <div
          key={i}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr 1fr auto',
            gap: 8,
            alignItems: 'center',
          }}
        >
          <select
            value={r.day_of_week}
            onChange={(e) => update(i, { day_of_week: Number(e.target.value) })}
            style={inputStyle}
          >
            {DAY_NAMES.map((d, idx) => (
              <option key={idx} value={idx}>{d}</option>
            ))}
          </select>
          <input
            type="time"
            value={r.start_time}
            onChange={(e) => update(i, { start_time: e.target.value })}
            style={inputStyle}
          />
          <input
            type="time"
            value={r.end_time}
            onChange={(e) => update(i, { end_time: e.target.value })}
            style={inputStyle}
          />
          <select
            value={r.slot_minutes}
            onChange={(e) => update(i, { slot_minutes: Number(e.target.value) })}
            style={inputStyle}
          >
            <option value={30}>30 min</option>
            <option value={45}>45 min</option>
            <option value={60}>60 min</option>
            <option value={90}>90 min</option>
          </select>
          <button type="button" className={s.btn} onClick={() => remove(i)}>×</button>
        </div>
      ))}
      <button type="button" className={s.btn} onClick={addRule}>
        + Agregar ventana
      </button>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  padding: '8px 10px',
  fontSize: 13,
  color: 'var(--text)',
};
