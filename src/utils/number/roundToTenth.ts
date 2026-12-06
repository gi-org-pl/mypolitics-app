// A number rounded to one decimal place, as the coordinates of a drawing are
// written: enough for a pixel, and short.
export const roundToTenth = (value: number): number =>
  Math.round(value * 10) / 10;
