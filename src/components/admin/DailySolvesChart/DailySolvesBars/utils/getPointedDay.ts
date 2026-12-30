// The index of the bar at a place of the chart, which the bars share out
// evenly; a place outside of it is the nearest bar.
export const getPointedDay = (
  x: number,
  { left, width }: Pick<DOMRect, "left" | "width">,
  days: number,
): number =>
  Math.min(days - 1, Math.max(0, Math.floor(((x - left) / width) * days)));
