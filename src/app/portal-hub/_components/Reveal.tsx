import s from '../portal-hub.module.css';

type Variant = 'fadeUp' | 'fadeIn' | 'scaleIn';

const VARIANT: Record<Variant, string> = {
  fadeUp: s.fadeUp,
  fadeIn: s.fadeIn,
  scaleIn: s.scaleIn,
};

const DELAY: Record<number, string> = {
  0: s.d0, 1: s.d1, 2: s.d2, 3: s.d3, 4: s.d4,
  5: s.d5, 6: s.d6, 7: s.d7, 8: s.d8,
};

export function Reveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  as: Tag = 'div',
  className = '',
}: {
  children: React.ReactNode;
  variant?: Variant;
  delay?: number;
  as?: React.ElementType;
  className?: string;
}) {
  const d = Math.max(0, Math.min(8, delay));
  return (
    <Tag className={`${VARIANT[variant]} ${DELAY[d]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
