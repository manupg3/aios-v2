'use client';

import type { ReactNode } from 'react';
import s from '../landing-aios.module.css';
import { useTheme } from '../_lib/theme';

export default function ThemedRoot({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  return (
    <div className={s.root} data-theme={theme}>
      {children}
    </div>
  );
}
