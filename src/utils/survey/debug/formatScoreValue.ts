const FRACTION_DIGITS = 1;
const NO_VALUE = "-";

// A value of 0 to 100 as the debug panel prints it: a percentage with one
// decimal, or a dash while there is no value.
export const formatScoreValue = (value?: number): string =>
  value === undefined ? NO_VALUE : `${value.toFixed(FRACTION_DIGITS)}%`;
