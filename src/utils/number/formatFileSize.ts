const MEGABYTE = 1024 * 1024;

// The size of a file the way a download link names it, in the locale's own
// form: whole kilobytes below a megabyte (at least one), megabytes with one
// decimal from there ("4,2 MB" in Polish).
export const formatFileSize = (bytes: number, locale: string): string => {
  const isMega = bytes >= MEGABYTE;

  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit: isMega ? "megabyte" : "kilobyte",
    unitDisplay: "short",
    maximumFractionDigits: isMega ? 1 : 0,
  }).format(isMega ? bytes / MEGABYTE : Math.max(1, bytes / 1024));
};
