// Whether a text is a day of the calendar written as YYYY-MM-DD. 2023-02-30
// has the form but is no day: the date a browser reads it as would be
// 2023-03-02.
export const isCalendarDay = (text: string): boolean => {
  const time = Date.parse(`${text}T00:00:00Z`);

  return (
    /^\d{4}-\d{2}-\d{2}$/.test(text) &&
    !Number.isNaN(time) &&
    new Date(time).toISOString().startsWith(text)
  );
};
