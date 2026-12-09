// Writes an ISO date (YYYY-MM-DD) out in digits in the given language
// ("23.05.2025" in Polish, "05/23/2025" in English). The date is read and
// written in UTC, so it is the same day in every time zone.
export const toNumericDate = (isoDate: string, locale: string): string =>
  new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
