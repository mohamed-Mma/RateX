import { useCallback, useEffect, useState } from 'react';

/** Runs an async fn whenever deps change. Keeps the previous data while reloading. */
export function useAsync(fn, deps) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let off = false;
    setState((s) => ({ status: 'loading', data: s.data, error: null }));
    fn()
      .then((data) => !off && setState({ status: 'ok', data, error: null }))
      .catch((error) => !off && setState((s) => ({ status: 'error', data: s.data, error })));
    return () => {
      off = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}
