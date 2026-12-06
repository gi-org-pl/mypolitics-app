const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

// Writes a date of the API in digits in the given language ("1.10.2026" in
// Polish), or nothing when it cannot be read. A bare date (YYYY-MM-DD) is
// the same day in every time zone; a moment is the day it was here.
export const toShortDate = (
  value: string,
  locale: string,
): string | undefined => {
  const isBareDate = ISO_DATE.test(value);
  const date = new Date(isBareDate ? `${value}T00:00:00Z` : value);

  if (Number.isNaN(date.getTime())) return undefined;

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    ...(isBareDate ? { timeZone: "UTC" } : {}),
  }).format(date);
};
