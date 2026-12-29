// The middle of a part of the ring, in percents of its box: the first part
// starts at the top, and the others follow clockwise.
export const getPartCentre = (
  place: number,
  count: number,
): { left: string; top: string } => {
  const angle = ((place + 0.5) / count) * 2 * Math.PI - Math.PI / 2;
  const toPercent = (offset: number) => `${(50 + 45 * offset).toFixed(1)}%`;

  return { left: toPercent(Math.cos(angle)), top: toPercent(Math.sin(angle)) };
};
