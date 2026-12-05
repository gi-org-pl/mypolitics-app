// The domains a cookie of a host may have been set for: the host itself and
// each parent domain with at least two labels. Google Analytics sets its
// cookies on the highest one it can.
export const getCookieDomains = (hostname: string): string[] => {
  const labels = hostname.split(".");

  return labels.slice(0, -1).map((_, index) => labels.slice(index).join("."));
};
