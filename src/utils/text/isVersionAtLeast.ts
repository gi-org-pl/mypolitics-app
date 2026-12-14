const toParts = (version: string): number[] | undefined => {
  const match = /^v?(\d+)\.(\d+)\.(\d+)/.exec(version.trim());

  return match ? match.slice(1).map(Number) : undefined;
};

// Whether a version (`major.minor.patch`, anything after it ignored) is the
// given one or later. A text that is not such a version is not.
export const isVersionAtLeast = (version: string, minimum: string): boolean => {
  const parts = toParts(version);
  const minimumParts = toParts(minimum);

  if (!parts || !minimumParts) return false;

  for (const [index, part] of parts.entries()) {
    if (part !== minimumParts[index]) return part > minimumParts[index];
  }

  return true;
};
