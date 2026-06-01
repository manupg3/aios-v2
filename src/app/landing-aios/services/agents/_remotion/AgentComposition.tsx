'use client';

/**
 * Hero animation for /services/agents.
 *
 * Domain-neutral agent "control panel". Avoids any sales/support
 * vocabulary so it reads as a general-purpose agent runtime.
 *
 * Layout:
 *   ┌─────────────────────────────────────────┐
 *   │  AGENT RUNTIME · v1        ● running     │  ← top bar
 *   ├─────────────────────────────────────────┤
 *   │            ┌──────┐                      │
 *   │            │ I/O  │                      │
 *   │            └──┬───┘                      │
 *   │      ┌────────┴────────┐                 │
 *   │  ┌───┤     CORE        ├───┐             │
 *   │  │   │   reasoning      │   │            │
 *   │  └─┬─┴─────────────────┴┬──┘             │
 *   │  TOOLS               MEMORY              │
 *   │            ┌──┴───┐                      │
 *   │            │AUDIT │                      │
 *   │            └──────┘                      │
 *   ├─────────────────────────────────────────┤
 *   │  log                                    │
 *   │  ● event.received   #4128 · 12ms        │
 *   │  ● context.resolved memory + 3 tools     │
 *   │  ● action.committed trace e7af2…         │
 *   └─────────────────────────────────────────┘
 *
 * One node activates at a time on a 8s loop. The active node has a
 * thin ring + filled icon. Everything else stays still.
 */

import { AbsoluteFill, useCurrentFrame } from 'remotion';

const INK = '#0a0a0a';
const SUB = '#4a4a4a';
const MUTED = '#8a8a82';
const PAPER = '#f5f4ef';
const SURFACE = '#ffffff';
const BORDER = '#d6d3c7';
const ACCENT = '#16a34a';

export const FPS = 30;
export const DURATION = 240;       // 8s loop
const STAGES = 4;
const PER_STAGE = DURATION / STAGES;

type Node = {
  key: 'input' | 'tools' | 'memory' | 'audit';
  label: string;
  caption: string;
  /** position on a 600×420 canvas */
  x: number;
  y: number;
  iconPath: string;
};

const NODES: Node[] = [
  { key: 'input',  label: 'I/O',    caption: 'event in',     x: 300, y:  60,
    iconPath: 'M5 12h14M13 6l6 6-6 6' },
  { key: 'tools',  label: 'TOOLS',  caption: 'api calls',    x: 105, y: 280,
    iconPath: 'M14.7 6.3a3.5 3.5 0 014.95 4.95L9 21l-6 1 1-6z' },
  { key: 'memory', label: 'MEMORY', caption: 'context · rag', x: 495, y: 280,
    iconPath: 'M3 5c0-1.7 4-3 9-3s9 1.3 9 3v14c0 1.7-4 3-9 3s-9-1.3-9-3zM3 12c0 1.7 4 3 9 3s9-1.3 9-3' },
  { key: 'audit',  label: 'AUDIT',  caption: 'trace · log',   x: 300, y: 355,
    iconPath: 'M3 4h18v16H3zM7 8h10M7 12h10M7 16h6' },
];

const LOG = [
  { tag: 'event.received',     meta: 'id #4128 · 12ms'         },
  { tag: 'context.resolved',   meta: 'memory + 3 tools'        },
  { tag: 'decision.made',      meta: 'confidence 0.94'         },
  { tag: 'action.committed',   meta: 'trace e7af2…'            },
  { tag: 'audit.logged',       meta: 'verified · idempotent'   },
];

export function AgentComposition() {
  const frame = useCurrentFrame();
  const stage = Math.floor(frame / PER_STAGE) % STAGES;

  return (
    <AbsoluteFill style={{ background: PAPER, fontFamily: 'Inter, sans-serif' }}>
      <Backdrop />
      <TopBar stage={stage} />
      <Diagram stage={stage} />
      <ActivityLog stage={stage} frame={frame} />
    </AbsoluteFill>
  );
}

function Backdrop() {
  return (
    <AbsoluteFill style={{
      backgroundImage:
        'radial-gradient(circle, rgba(10,10,10,0.04) 1px, transparent 1.5px)',
      backgroundSize: '22px 22px',
    }} />
  );
}

function TopBar({ stage }: { stage: number }) {
  const labels = ['receiving input', 'resolving context', 'deciding action', 'auditing run'];
  return (
    <div style={{
      position: 'absolute',
      top: 28, left: 28, right: 28,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 16px',
      background: SURFACE,
      border: `1px solid ${BORDER}`,
      borderRadius: 12,
      boxShadow: '0 1px 0 rgba(0,0,0,0.02), 0 6px 14px -8px rgba(0,0,0,0.10)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{
          width: 24, height: 24, borderRadius: 8,
          background: INK, color: PAPER,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          fontWeight: 700, fontSize: 12, letterSpacing: '-0.02em',
        }}>A</span>
        <div style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 11, color: INK, letterSpacing: '0.12em' }}>
          AGENT RUNTIME
          <span style={{ color: MUTED, marginLeft: 8 }}>· v1.0</span>
        </div>
      </div>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 12px',
        background: PAPER,
        border: `1px solid ${BORDER}`,
        borderRadius: 999,
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: 10.5,
        color: INK,
      }}>
        <Heartbeat />
        <span style={{ color: MUTED }}>{labels[stage]}</span>
      </div>
    </div>
  );
}

function Heartbeat() {
  const frame = useCurrentFrame();
  const t = (frame % 60) / 60;
  const op = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
  return (
    <span style={{
      width: 7, height: 7, borderRadius: 999,
      background: ACCENT,
      opacity: Math.max(0.3, op),
    }} />
  );
}

function Diagram({ stage }: { stage: number }) {
  const activeKey = NODES[stage].key;
  return (
    <div style={{
      position: 'absolute',
      top: 92, left: 28, right: 28,
      height: 440,
      background: SURFACE,
      border: `1px solid ${BORDER}`,
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      {/* faint dot grid inside the panel */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle, rgba(10,10,10,0.05) 1px, transparent 1.5px)',
        backgroundSize: '18px 18px',
      }} />

      {/* SVG with connections + core */}
      <svg width="100%" height="100%" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" style={{ position: 'absolute', inset: 0 }}>
        {/* connections core → each node */}
        {NODES.map((n) => (
          <line
            key={n.key}
            x1={300} y1={220}
            x2={n.x} y2={n.y}
            stroke={n.key === activeKey ? INK : BORDER}
            strokeWidth={n.key === activeKey ? 1.6 : 1}
            strokeDasharray={n.key === activeKey ? '' : '3 5'}
          />
        ))}

        {/* core circle */}
        <CoreCircle />

        {/* CORE label */}
        <text x={300} y={214} textAnchor="middle" fill={MUTED} fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="1.6">CORE</text>
        <text x={300} y={234} textAnchor="middle" fill={INK} fontFamily="Inter, sans-serif" fontSize="18" fontWeight={600} letterSpacing="-0.4">reasoning</text>
      </svg>

      {/* node cards (HTML so we can use icons + transitions) */}
      {NODES.map((n) => (
        <NodeCard key={n.key} node={n} active={n.key === activeKey} />
      ))}
    </div>
  );
}

function CoreCircle() {
  const frame = useCurrentFrame();
  // very slow breath
  const r = 70 + Math.sin(frame / 26) * 1.4;
  return (
    <>
      <defs>
        <radialGradient id="coreFill" cx="0.35" cy="0.30" r="0.85">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f7f6f1" />
          <stop offset="100%" stopColor="#ececdf" />
        </radialGradient>
      </defs>
      <circle cx={300} cy={220} r={r} fill="url(#coreFill)" stroke={BORDER} strokeWidth="1" />
      <circle cx={300} cy={220} r={r + 14} fill="none" stroke={BORDER} strokeOpacity="0.55" strokeDasharray="2 7" />
    </>
  );
}

function NodeCard({ node, active }: { node: Node; active: boolean }) {
  // Card is positioned at node.x / node.y (center coords on the 600×420 canvas).
  // Translate so the box centers on the point.
  return (
    <div style={{
      position: 'absolute',
      left: `${(node.x / 600) * 100}%`,
      top: `${(node.y / 420) * 100}%`,
      transform: 'translate(-50%, -50%)',
      padding: '12px 18px',
      minWidth: 156,
      background: active ? INK : SURFACE,
      color: active ? PAPER : INK,
      border: `1px solid ${active ? INK : BORDER}`,
      borderRadius: 12,
      boxShadow: active ? '0 12px 26px rgba(0,0,0,0.16)' : '0 1px 0 rgba(0,0,0,0.02)',
      transition: 'background 0.35s ease, color 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
    }}>
      <span style={{
        width: 30, height: 30, borderRadius: 8,
        background: active ? PAPER : PAPER,
        color: active ? INK : INK,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${active ? PAPER : BORDER}`,
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={node.iconPath} />
        </svg>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span style={{
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          fontSize: 9.5, letterSpacing: '0.14em',
          color: active ? 'rgba(245,244,239,0.6)' : MUTED,
        }}>{node.label}</span>
        <span style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.015em' }}>{node.caption}</span>
      </div>
    </div>
  );
}

function ActivityLog({ stage, frame }: { stage: number; frame: number }) {
  // Show 3 most recent log rows, scrolled by stage so the list animates.
  const rotated = LOG.map((_, i) => LOG[(i + stage) % LOG.length]);
  return (
    <div style={{
      position: 'absolute',
      bottom: 28, left: 28, right: 28,
      padding: '14px 18px',
      background: INK,
      color: PAPER,
      borderRadius: 12,
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 8,
      }}>
        <span style={{ fontSize: 10, letterSpacing: '0.16em', color: 'rgba(245,244,239,0.55)' }}>RUN LOG</span>
        <span style={{ fontSize: 10, color: 'rgba(245,244,239,0.45)' }}>
          uptime · {Math.floor(frame / FPS).toString().padStart(2, '0')}:{(frame % FPS * 2 % 60).toString().padStart(2, '0')}
        </span>
      </div>
      {rotated.slice(0, 3).map((row, i) => (
        <div key={`${stage}-${i}`} style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '4px 0',
          fontSize: 11.5,
          opacity: 1 - i * 0.28,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999,
            background: i === 0 ? ACCENT : 'rgba(245,244,239,0.35)',
            flexShrink: 0,
          }} />
          <span style={{ color: i === 0 ? PAPER : 'rgba(245,244,239,0.7)', fontWeight: i === 0 ? 600 : 400 }}>{row.tag}</span>
          <span style={{ color: 'rgba(245,244,239,0.45)', marginLeft: 'auto' }}>{row.meta}</span>
        </div>
      ))}
    </div>
  );
}
