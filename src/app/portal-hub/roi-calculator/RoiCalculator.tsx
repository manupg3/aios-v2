'use client';

import { useState } from 'react';
import Link from 'next/link';
import s from '../portal-hub.module.css';

const fmtMoney = (n: number) =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);

const fmtHours = (n: number) =>
  new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 }).format(n);

export function RoiCalculator() {
  const [employees, setEmployees] = useState(5);
  const [minutesPerDay, setMinutesPerDay] = useState(60);
  const [hourlyCost, setHourlyCost] = useState(25);
  const [workdaysPerMonth, setWorkdaysPerMonth] = useState(22);
  const [automationCoverage, setAutomationCoverage] = useState(70);

  const hoursPerEmployeeMonth = (minutesPerDay / 60) * workdaysPerMonth;
  const totalHoursMonth = hoursPerEmployeeMonth * employees;
  const coverage = automationCoverage / 100;
  const hoursSavedMonth = totalHoursMonth * coverage;
  const moneySavedMonth = hoursSavedMonth * hourlyCost;
  const moneySavedYear = moneySavedMonth * 12;

  const kpis: Array<{ label: string; value: string; meta: string }> = [
    {
      label: 'Horas ahorradas / mes',
      value: fmtHours(hoursSavedMonth) + ' h',
      meta: `${fmtHours(totalHoursMonth)} h totales antes de automatizar`,
    },
    {
      label: 'Ahorro mensual',
      value: fmtMoney(moneySavedMonth),
      meta: `${employees} empleados · ${automationCoverage}% automatizado`,
    },
    {
      label: 'Ahorro anual',
      value: fmtMoney(moneySavedYear),
      meta: 'Proyección a 12 meses',
    },
    {
      label: 'Payback estimado',
      value:
        moneySavedMonth > 0
          ? `${(8000 / moneySavedMonth).toFixed(1)} meses`
          : '—',
      meta: 'Sobre proyecto promedio de USD 8.000',
    },
  ];

  return (
    <>
      <section className={s.kpiGrid} aria-live="polite">
        {kpis.map((k) => (
          <div key={k.label} className={s.kpiCard}>
            <span className={s.kpiLabel}>{k.label}</span>
            <span className={s.kpiValue}>{k.value}</span>
            <span className={s.kpiMeta}>{k.meta}</span>
          </div>
        ))}
      </section>

      <div className={s.panel} style={{ marginBottom: 18 }}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Variables del proceso</h2>
            <span className={s.panelSub}>Ajustá los valores según tu operación real</span>
          </div>
        </div>

        <div className={s.panelBodyPadded}>
          <div className={s.formRow}>
            <Field
              label="Empleados involucrados"
              suffix="personas"
              value={employees}
              onChange={setEmployees}
              min={1}
              max={500}
              step={1}
            />
            <Field
              label="Minutos por persona / día"
              suffix="min"
              value={minutesPerDay}
              onChange={setMinutesPerDay}
              min={5}
              max={480}
              step={5}
            />
          </div>

          <div className={s.formRow}>
            <Field
              label="Costo por hora (USD)"
              suffix="USD"
              value={hourlyCost}
              onChange={setHourlyCost}
              min={5}
              max={500}
              step={1}
            />
            <Field
              label="Días hábiles por mes"
              suffix="días"
              value={workdaysPerMonth}
              onChange={setWorkdaysPerMonth}
              min={10}
              max={31}
              step={1}
            />
          </div>

          <Field
            label="Cobertura de automatización"
            suffix="%"
            value={automationCoverage}
            onChange={setAutomationCoverage}
            min={10}
            max={100}
            step={5}
            help="Qué porcentaje del proceso podría hacer un agente o automatización sin intervención humana."
          />
        </div>
      </div>

      <div className={s.panel}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>¿Te cierran los números?</h2>
            <span className={s.panelSub}>
              Si el ahorro proyectado vale la pena, conversemos cómo lo construimos.
            </span>
          </div>
          <Link href="/services" className={`${s.btn} ${s.btnPrimary}`}>
            Hablar con un especialista
          </Link>
        </div>
      </div>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  min,
  max,
  step,
  suffix,
  help,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  help?: string;
}) {
  return (
    <div className={s.formGroup}>
      <label className={s.formLabel}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ flex: 1, accentColor: 'var(--accent)' }}
        />
        <input
          type="number"
          className={s.formInput}
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n)) onChange(n);
          }}
          style={{ width: 90, textAlign: 'right' }}
        />
        {suffix && (
          <span style={{ fontSize: 12, color: 'var(--text-3)', minWidth: 48 }}>{suffix}</span>
        )}
      </div>
      {help && (
        <p style={{ fontSize: 11.5, color: 'var(--text-3)', margin: '4px 0 0' }}>{help}</p>
      )}
    </div>
  );
}
