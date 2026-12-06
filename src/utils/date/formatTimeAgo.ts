// The steps of the scale: each unit is used until the next one is whole.
const UNITS: readonly { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] =
  [
    { unit: "year", seconds: 365 * 24 * 60 * 60 },
    { unit: "month", seconds: 30 * 24 * 60 * 60 },
    { unit: "day", seconds: 24 * 60 * 60 },
    { unit: "hour", seconds: 60 * 60 },
    { unit: "minute", seconds: 60 },
  ];

// Under a minute it is now: the seconds of a change are no news.
const NOW_STEP = { unit: "second", seconds: Number.POSITIVE_INFINITY } as const;

// How long ago a moment was, in the largest whole unit and the short words
// of the language ("teraz", "5 min temu", "2 godz. temu", "wczoraj"). A moment in
// the future - a clock ahead of this one - counts as now; a date that cannot
// be read gives an empty text.
export const formatTimeAgo = (
  isoDateTime: string,
  now: Date,
  locale: string,
): string => {
  const time = new Date(isoDateTime).getTime();

  if (Number.isNaN(time)) return "";

  const elapsed = Math.max(0, (now.getTime() - time) / 1000);
  const step = UNITS.find(({ seconds }) => elapsed >= seconds) ?? NOW_STEP;

  return new Intl.RelativeTimeFormat(locale, {
    numeric: "auto",
    style: "short",
  }).format(-Math.floor(elapsed / step.seconds), step.unit);
};
