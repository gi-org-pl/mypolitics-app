export interface CalendarDate {
  year: number;
  month: number; // 1 - January
  day: number;
}

// The day of the calendar a moment falls on, in the time zone of the reader
// (or the one given).
export const toCalendarDate = (
  moment: Date,
  timeZone?: string,
): CalendarDate => {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone,
  }).formatToParts(moment);
  const read = (type: keyof CalendarDate) =>
    Number(parts.find((part) => part.type === type)?.value);

  return { year: read("year"), month: read("month"), day: read("day") };
};
