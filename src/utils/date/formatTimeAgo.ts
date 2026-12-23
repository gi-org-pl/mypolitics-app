import { type CalendarDate, toCalendarDate } from "./toCalendarDate";

const MINUTE_SECONDS = 60;
const HOUR_SECONDS = 60 * MINUTE_SECONDS;
const DAY_SECONDS = 24 * HOUR_SECONDS;
const YEAR_MONTHS = 12;

interface TimeAgo {
  unit: Intl.RelativeTimeFormatUnit;
  count: number;
  numeric: Intl.RelativeTimeFormatNumeric; // auto: may be a word ("yesterday")
}

const toDayNumber = ({ year, month, day }: CalendarDate): number =>
  Date.UTC(year, month - 1, day) / 1000 / DAY_SECONDS;

// Under a minute it is now: the seconds of a change are no news.
const countTime = (elapsed: number): TimeAgo => {
  if (elapsed >= HOUR_SECONDS)
    return {
      unit: "hour",
      count: Math.floor(elapsed / HOUR_SECONDS),
      numeric: "auto",
    };

  if (elapsed >= MINUTE_SECONDS)
    return {
      unit: "minute",
      count: Math.floor(elapsed / MINUTE_SECONDS),
      numeric: "auto",
    };

  return { unit: "second", count: 0, numeric: "auto" };
};

// Counts from one day of the calendar to a later one, in the largest unit
// that is whole. A month is whole on the same day of a later month.
const countDates = (from: CalendarDate, to: CalendarDate): TimeAgo => {
  const years = to.year - from.year;
  const months = years * YEAR_MONTHS + to.month - from.month;
  const wholeMonths = months - (to.day < from.day ? 1 : 0);

  if (wholeMonths >= YEAR_MONTHS)
    return {
      unit: "year",
      count: Math.floor(wholeMonths / YEAR_MONTHS),
      numeric: years === 1 ? "auto" : "always",
    };

  if (wholeMonths >= 1)
    return {
      unit: "month",
      count: wholeMonths,
      numeric: months === 1 ? "auto" : "always",
    };

  return {
    unit: "day",
    count: toDayNumber(to) - toDayNumber(from),
    numeric: "auto",
  };
};

// How long ago a moment was, in the largest whole unit and the short words
// of the language: minutes and hours within a day, then days, months and
// years of the calendar in the time zone of the reader (or the one given). A
// word for the previous day, month or year stands only for a date in it:
// from 31 October to 1 December is "1 month ago", not "last month". A moment
// in the future - a clock ahead of this one - counts as now; a date that
// cannot be read gives an empty text.
export const formatTimeAgo = (
  isoDateTime: string,
  now: Date,
  locale: string,
  timeZone?: string,
): string => {
  const moment = new Date(isoDateTime);

  if (Number.isNaN(moment.getTime())) return "";

  const elapsed = Math.max(0, (now.getTime() - moment.getTime()) / 1000);
  const { unit, count, numeric } =
    elapsed < DAY_SECONDS
      ? countTime(elapsed)
      : countDates(
          toCalendarDate(moment, timeZone),
          toCalendarDate(now, timeZone),
        );

  return new Intl.RelativeTimeFormat(locale, {
    numeric,
    style: "short",
  }).format(-count, unit);
};
