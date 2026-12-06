// Writes an exact moment (an ISO timestamp) out as its day, with the name
// of the month, and its time in hours and minutes, in the given language
// and the time zone of the reader (or the one given). A timestamp that is
// not a date is returned as it came.
export const toDateTime = (
  timestamp: string,
  locale: string,
  timeZone?: string,
): string => {
  const moment = new Date(timestamp);

  if (Number.isNaN(moment.getTime())) return timestamp;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeStyle: "short",
    timeZone,
  }).format(moment);
};
