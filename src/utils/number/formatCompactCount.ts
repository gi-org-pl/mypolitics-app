const SIGNIFICANT_DIGITS = 3;

// A count written short in a locale's own way, rounded down to three digits
// so that it never claims more than there is: 398 053 is 398 thousand and
// 1 543 377 is 1.54 million, each in the locale's own short form ("398K" in
// English). Below a thousand it is the exact number.
export const formatCompactCount = (count: number, locale: string): string => {
  if (count < 1000) return new Intl.NumberFormat(locale).format(count);

  const step = 10 ** (Math.floor(Math.log10(count)) + 1 - SIGNIFICANT_DIGITS);

  return new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumSignificantDigits: SIGNIFICANT_DIGITS,
  }).format(Math.floor(count / step) * step);
};
