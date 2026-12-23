import { useCallback, useLayoutEffect, useRef } from "react";

// One function for the whole life of the component, which calls the callback
// of the last render. For what runs an effect again on every new function: a
// modal that is handed a new `onClose` moves the focus back to its first
// control, so a parent rendering again would take it out of the field in use.
export const useStableCallback = <Args extends unknown[], Result>(
  callback: (...args: Args) => Result,
) => {
  const latest = useRef(callback);

  useLayoutEffect(() => {
    latest.current = callback;
  });

  return useCallback((...args: Args) => latest.current(...args), []);
};
