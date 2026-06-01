'use client';

import { useEffect, useState, useCallback } from 'react';
import type { FreeConsultation } from './types';
import { defaultConsultations } from './mock-data';

const STORAGE_KEY = 'aios:consultations';
const CHANGE_EVENT = 'aios:consultations-changed';

type Store = Record<string, FreeConsultation>;

function readStore(): Store {
  if (typeof window === 'undefined') return defaultConsultations;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultConsultations;
    const parsed = JSON.parse(raw) as Store;
    return { ...defaultConsultations, ...parsed };
  } catch {
    return defaultConsultations;
  }
}

function writeStore(next: Store) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useConsultation(
  clientId: string,
  initial?: FreeConsultation,
): [FreeConsultation, (updates: Partial<FreeConsultation>) => void] {
  const fallback = initial ?? defaultConsultations[clientId] ?? {
    clientId,
    topic: 'Diagnóstico del negocio · qué servicios de Aios pueden ayudarte',
    status: 'unscheduled' as const,
  };

  const [data, setData] = useState<FreeConsultation>(fallback);

  useEffect(() => {
    setData(readStore()[clientId] ?? fallback);
    const sync = () => setData(readStore()[clientId] ?? fallback);
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [clientId]);

  const update = useCallback((updates: Partial<FreeConsultation>) => {
    const current = readStore();
    const next = {
      ...current,
      [clientId]: { ...(current[clientId] ?? fallback), ...updates },
    };
    writeStore(next);
    setData(next[clientId]);
  }, [clientId]);

  return [data, update];
}

export function useAllConsultations(): [Store, (clientId: string, updates: Partial<FreeConsultation>) => void] {
  const [store, setStore] = useState<Store>(defaultConsultations);

  useEffect(() => {
    setStore(readStore());
    const sync = () => setStore(readStore());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const update = useCallback((clientId: string, updates: Partial<FreeConsultation>) => {
    const current = readStore();
    const next = {
      ...current,
      [clientId]: { ...(current[clientId] ?? defaultConsultations[clientId]), ...updates },
    };
    writeStore(next);
    setStore(next);
  }, []);

  return [store, update];
}

export function resetConsultations() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}
