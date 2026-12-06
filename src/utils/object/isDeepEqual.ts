const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Whether two plain values (what JSON can hold) are the same, whatever the
// order of their keys. A key whose value is undefined counts as absent.
export const isDeepEqual = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) return true;

  if (Array.isArray(a) && Array.isArray(b))
    return (
      a.length === b.length &&
      a.every((item, index) => isDeepEqual(item, b[index]))
    );

  if (!isRecord(a) || !isRecord(b)) return false;

  const keys = new Set(
    [...Object.keys(a), ...Object.keys(b)].filter(
      (key) => a[key] !== undefined || b[key] !== undefined,
    ),
  );

  return [...keys].every((key) => isDeepEqual(a[key], b[key]));
};
