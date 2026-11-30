'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

type LoaderContextValue = {
  ready: boolean;
  complete: () => void;
};

const LoaderContext = createContext<LoaderContextValue | null>(null);

export function LoaderProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const complete = useCallback(() => setReady(true), []);
  const value = useMemo(() => ({ ready, complete }), [ready, complete]);

  return <LoaderContext.Provider value={value}>{children}</LoaderContext.Provider>;
}

export function useLoaderReady(): boolean {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoaderReady must be used within LoaderProvider');
  }
  return context.ready;
}

export function useLoaderComplete(): () => void {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoaderComplete must be used within LoaderProvider');
  }
  return context.complete;
}
