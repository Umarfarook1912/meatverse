'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { BulkOrderDialog } from '@/components/order/BulkOrderDialog';

type BulkOrderContextValue = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const BulkOrderContext = createContext<BulkOrderContextValue | null>(null);

export function BulkOrderProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, close, isOpen }), [open, close, isOpen]);

  return (
    <BulkOrderContext.Provider value={value}>
      {children}
      <BulkOrderDialog open={isOpen} onClose={close} />
    </BulkOrderContext.Provider>
  );
}

export function useBulkOrder(): BulkOrderContextValue {
  const context = useContext(BulkOrderContext);
  if (!context) {
    throw new Error('useBulkOrder must be used within BulkOrderProvider');
  }
  return context;
}
