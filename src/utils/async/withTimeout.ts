// The promise's value, or the fallback once `ms` have passed without one. A
// rejection is passed on as it is. The timer is cleared either way.
export const withTimeout = <T, F>(
  promise: Promise<T>,
  ms: number,
  fallback: F,
): Promise<T | F> => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<F>((resolve) => {
    timer = setTimeout(() => resolve(fallback), ms);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};
