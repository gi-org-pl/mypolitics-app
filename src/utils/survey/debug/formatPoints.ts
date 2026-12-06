const FRACTION_DIGITS = 2;

const toShortNumber = (value: number): string =>
  String(Number(value.toFixed(FRACTION_DIGITS)));

// Points out of a maximum as the debug panel prints them: "3/4", with at most
// two decimals, which a category weight can bring in.
export const formatPoints = (points: number, maximum: number): string =>
  `${toShortNumber(points)}/${toShortNumber(maximum)}`;
