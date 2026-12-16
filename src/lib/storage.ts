import { useEffect, useState } from 'react';

/** Un valor que se guarda en el teléfono (localStorage). Si no se puede guardar, funciona igual. */
export function usePersisted(key: string, initial: string) {
  const [value, setValue] = useState<string>(() => {
    try {
      return localStorage.getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* modo privado */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
