// Writes an ISO date (YYYY-MM-DD) out in full in the given language, with
// the name of the month ("September 17, 2023" in English). The date is read
// and written in UTC, so it is the same day in every time zone.
export const toLongDate = (isoDate: string, locale: string): string =>
  new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
