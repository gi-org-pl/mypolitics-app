// How the colour gives way from the edge of the screen: eased, so it has no
// line where it ends.
const EASED_STOPS = [1, 0.74, 0.54, 0.38, 0.26, 0.17, 0.1, 0.05, 0.02, 0];

// A gradient of a colour, `percent` strong at the edge.
export const getGlowStyle = (
  towards: "left" | "right" | "top" | "bottom",
  color: string,
  percent: number,
): { backgroundImage: string } => ({
  backgroundImage: `linear-gradient(to ${towards}, ${EASED_STOPS.map(
    (share) =>
      `color-mix(in srgb, var(${color}) ${(share * percent).toFixed(1)}%, transparent)`,
  ).join(", ")})`,
});
