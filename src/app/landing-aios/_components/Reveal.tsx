'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import s from '../landing-aios.module.css';

/**
 * IntersectionObserver-based fade + slide-up on scroll. One-shot —
 * once visible we disconnect so re-scrolling doesn't replay.
 * Respects `prefers-reduced-motion` via the .reveal CSS rule.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const cls = `${s.reveal} ${visible ? s.revealVisible : ''} ${className ?? ''}`.trim();
  const style = delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    <div ref={ref} className={cls} style={style}>
      {children}
    </div>
  );
}
