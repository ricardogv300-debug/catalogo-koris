import { useCallback, useEffect, useMemo, useState } from 'react';
import { findProduct, type Product } from '../data/products';

/** Lo que se guarda: producto + cantidad */
export type Line = { pid: string; qty: number };
export type CartLine = Line & { product: Product; subtotal: number };

const KEY = 'koris-carrito-v1';
export const MAX_QTY = 20;

// Canastas viejas que se guardaban en localStorage: se borran para que no reaparezcan.
try {
  localStorage.removeItem(KEY);
} catch {
  /* modo privado */
}

function load(): Line[] {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => l && typeof l.qty === 'number' && findProduct(l.pid)) : [];
  } catch {
    return [];
  }
}

/** Carrito guardado solo mientras la pestaña esté abierta (sessionStorage): aguanta recargar, se borra al cerrar. */
export function useCart() {
  const [lines, setLines] = useState<Line[]>(load);

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* modo privado */
    }
  }, [lines]);

  const items: CartLine[] = useMemo(
    () =>
      lines.flatMap((l) => {
        const product = findProduct(l.pid);
        return product ? [{ ...l, product, subtotal: product.price * l.qty }] : [];
      }),
    [lines],
  );

  const add = useCallback((pid: string) => {
    setLines((ls) => {
      const found = ls.find((l) => l.pid === pid);
      if (found) return ls.map((l) => (l.pid === pid ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l));
      return [...ls, { pid, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((pid: string, qty: number) => {
    setLines((ls) =>
      qty <= 0 ? ls.filter((l) => l.pid !== pid) : ls.map((l) => (l.pid === pid ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.subtotal, 0);
  const qtyOf = (pid: string) => lines.find((l) => l.pid === pid)?.qty ?? 0;

  return { items, add, setQty, clear, count, total, qtyOf };
}
