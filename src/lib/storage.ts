import { useEffect, useState } from 'react';

const store = (where: 'local' | 'session') => (where === 'session' ? sessionStorage : localStorage);

/**
 * Un valor que se guarda en el teléfono. Si no se puede guardar, funciona igual.
 * 'local' se queda aunque cierren la página; 'session' se borra al cerrar la pestaña.
 */
export function usePersisted(key: string, initial: string, where: 'local' | 'session' = 'local') {
  const [value, setValue] = useState<string>(() => {
    try {
      return store(where).getItem(key) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      store(where).setItem(key, value);
    } catch {
      /* modo privado */
    }
  }, [key, value, where]);
  return [value, setValue] as const;
}
