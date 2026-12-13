const round = (value: number) => Math.round(value * 100) / 100;

// The outline of the share of a clock face that so many minutes cover, from
// twelve o'clock clockwise, as an SVG path around the centre (cx, cy) with
// the given radius. Nothing below a minute; the whole face from an hour on.
export const toClockSectorPath = (
  minutes: number,
  cx: number,
  cy: number,
  radius: number,
): string => {
  if (!(minutes > 0)) return "";

  if (minutes >= 60) {
    return `M${cx} ${cy - radius}A${radius} ${radius} 0 1 1 ${cx} ${cy + radius}A${radius} ${radius} 0 1 1 ${cx} ${cy - radius}Z`;
  }

  const angle = (minutes / 60) * 2 * Math.PI;
  const x = round(cx + radius * Math.sin(angle));
  const y = round(cy - radius * Math.cos(angle));
  const isLarge = minutes > 30 ? 1 : 0;

  return `M${cx} ${cy}L${cx} ${cy - radius}A${radius} ${radius} 0 ${isLarge} 1 ${x} ${y}Z`;
};
