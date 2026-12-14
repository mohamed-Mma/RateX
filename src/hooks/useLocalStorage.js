import { useCallback, useState } from 'react';

export function useLocalStorage(key, initial) {
  const k = `ratex:${key}`;
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(k);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  const set = useCallback(
    (next) => {
      setValue(next);
      try {
        localStorage.setItem(k, JSON.stringify(next));
      } catch {
        /* private mode / quota - preference simply won't persist */
      }
    },
    [k]
  );
  return [value, set];
}
