import type { OrderLine } from '@/types/order';
import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const newLineId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

type Ctx = {
  lines: OrderLine[];
  orderNotes: string;
  setOrderNotes: (s: string) => void;
  addLine: (line: Omit<OrderLine, 'id'>) => void;
  updateLine: (id: string, patch: Partial<Pick<OrderLine, 'quantity' | 'detail' | 'unit'>>) => void;
  removeLine: (id: string) => void;
  clearOrder: () => void;
};

const OrderContext = createContext<Ctx | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [orderNotes, setOrderNotes] = useState('');

  const addLine = useCallback((line: Omit<OrderLine, 'id'>) => {
    setLines((prev) => [
      ...prev,
      {
        ...line,
        id: newLineId(),
        quantity: line.quantity || '1',
        unit: line.unit || 'ea',
      },
    ]);
  }, []);

  const updateLine = useCallback(
    (id: string, patch: Partial<Pick<OrderLine, 'quantity' | 'detail' | 'unit'>>) => {
      setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    },
    []
  );

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clearOrder = useCallback(() => {
    setLines([]);
    setOrderNotes('');
  }, []);

  const value = useMemo(
    () => ({
      lines,
      orderNotes,
      setOrderNotes,
      addLine,
      updateLine,
      removeLine,
      clearOrder,
    }),
    [lines, orderNotes, setOrderNotes, addLine, updateLine, removeLine, clearOrder]
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const c = useContext(OrderContext);
  if (!c) throw new Error('useOrder must be used within OrderProvider');
  return c;
}
