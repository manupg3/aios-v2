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

type Preset = {
  id: string;
  industry: string;
  company: string;
  process: string;
  employees: number;
  minutesPerDay: number;
  hourlyCost: number;
  workdaysPerMonth: number;
  automationCoverage: number;
  accent: string;
};

const PRESETS: Preset[] = [
  {
    id: 'real-estate',
    industry: 'Real estate',
    company: 'Inmobiliaria boutique · 3 sucursales',
    process: 'Calificación de leads y agendamiento de visitas',
    employees: 4,
    minutesPerDay: 180,
    hourlyCost: 22,
    workdaysPerMonth: 22,
    automationCoverage: 75,
    accent: '#5e6ad2',
  },
  {
    id: 'e-commerce',
    industry: 'E-commerce',
    company: 'Marca DTC · 4 marketplaces',
    process: 'Reposición de stock multi-canal',
    employees: 2,
    minutesPerDay: 240,
    hourlyCost: 28,
    workdaysPerMonth: 22,
    automationCoverage: 85,
    accent: '#4cb782',
  },
  {
    id: 'salud',
    industry: 'Salud',
    company: 'Clínica multi-sede · 8 médicos',
    process: 'Admisión, turnos y carga de historia clínica',
    employees: 3,
    minutesPerDay: 300,
    hourlyCost: 18,
    workdaysPerMonth: 22,
    automationCoverage: 60,
    accent: '#eb5757',
  },
  {
    id: 'finanzas',
    industry: 'Finanzas',
    company: 'Fintech de crédito · 1.200 solicitudes/mes',
    process: 'Análisis crediticio y scoring inicial',
    employees: 6,
    minutesPerDay: 200,
    hourlyCost: 35,
    workdaysPerMonth: 22,
    automationCoverage: 70,
    accent: '#4ea1f3',
  },
  {
    id: 'marketing',
    industry: 'Marketing',
    company: 'Agencia performance · 18 clientes',
    process: 'Reportes y consolidación de métricas',
    employees: 5,
    minutesPerDay: 120,
    hourlyCost: 30,
    workdaysPerMonth: 22,
    automationCoverage: 80,
    accent: '#9b7ae0',
  },
  {
    id: 'logistica',
    industry: 'Logística',
    company: 'Flota última milla · 22 vehículos',
    process: 'Planificación de rutas y reasignación',
    employees: 2,
    minutesPerDay: 240,
    hourlyCost: 24,
    workdaysPerMonth: 26,
    automationCoverage: 75,
    accent: '#3aa6a6',
  },
];

const DEFAULT_PRESET = PRESETS[0];

export function RoiCalculator() {
  const [activePreset, setActivePreset] = useState<string>(DEFAULT_PRESET.id);
  const [employees, setEmployees] = useState(DEFAULT_PRESET.employees);
  const [minutesPerDay, setMinutesPerDay] = useState(DEFAULT_PRESET.minutesPerDay);
  const [hourlyCost, setHourlyCost] = useState(DEFAULT_PRESET.hourlyCost);
  const [workdaysPerMonth, setWorkdaysPerMonth] = useState(DEFAULT_PRESET.workdaysPerMonth);
  const [automationCoverage, setAutomationCoverage] = useState(DEFAULT_PRESET.automationCoverage);

  const applyPreset = (p: Preset) => {
    setActivePreset(p.id);
    setEmployees(p.employees);
    setMinutesPerDay(p.minutesPerDay);
    setHourlyCost(p.hourlyCost);
    setWorkdaysPerMonth(p.workdaysPerMonth);
    setAutomationCoverage(p.automationCoverage);
  };

  const onCustomChange = <T,>(setter: (v: T) => void) => (v: T) => {
    setActivePreset('custom');
    setter(v);
  };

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

  const activePresetData = PRESETS.find((p) => p.id === activePreset);

  return (
    <>
      <div className={s.panel} style={{ marginBottom: 18 }}>
        <div className={s.panelHead}>
          <div>
            <h2 className={s.panelTitle}>Casos de empresas reales</h2>
            <span className={s.panelSub}>
              Cargá un escenario tipo y mirá el impacto, después ajustalo a tu medida.
            </span>
          </div>
        </div>
        <div
          className={s.panelBodyPadded}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}
        >
          {PRESETS.map((p) => {
            const active = activePreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                aria-pressed={active}
                style={{
                  textAlign: 'left',
                  padding: 14,
                  borderRadius: 10,
                  border: '1px solid ' + (active ? p.accent : 'var(--border)'),
                  background: active ? `linear-gradient(135deg, ${p.accent}14, transparent 60%)` : 'var(--surface)',
                  cursor: 'pointer',
                  transition: 'border-color 80ms, background 120ms',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontWeight: 600,
                    color: p.accent,
                  }}
                >
                  {p.industry}
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{p.company}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-3)', lineHeight: 1.45 }}>{p.process}</span>
              </button>
            );
          })}
        </div>
      </div>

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
            <span className={s.panelSub}>
              {activePresetData
                ? `Datos típicos para ${activePresetData.company.toLowerCase()}. Ajustalos a tu caso.`
                : 'Estás ajustando valores personalizados.'}
            </span>
          </div>
        </div>

        <div className={s.panelBodyPadded}>
          <div className={s.formRow}>
            <Field
              label="Empleados involucrados"
              suffix="personas"
              value={employees}
              onChange={onCustomChange(setEmployees)}
              min={1}
              max={500}
              step={1}
            />
            <Field
              label="Minutos por persona / día"
              suffix="min"
              value={minutesPerDay}
              onChange={onCustomChange(setMinutesPerDay)}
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
              onChange={onCustomChange(setHourlyCost)}
              min={5}
              max={500}
              step={1}
            />
            <Field
              label="Días hábiles por mes"
              suffix="días"
              value={workdaysPerMonth}
              onChange={onCustomChange(setWorkdaysPerMonth)}
              min={10}
              max={31}
              step={1}
            />
          </div>

          <Field
            label="Cobertura de automatización"
            suffix="%"
            value={automationCoverage}
            onChange={onCustomChange(setAutomationCoverage)}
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
          <Link href="/portal-hub/services" className={`${s.btn} ${s.btnPrimary}`}>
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
