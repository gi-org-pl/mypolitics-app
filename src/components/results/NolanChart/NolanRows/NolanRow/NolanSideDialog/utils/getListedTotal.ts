import type { CompassSideMember } from "@/types/results";

// How far floating-point sums of the same points may stand apart.
const TOLERANCE = 1e-6;

// What the listed orientations of a side brought to it together: the value
// of the side, or less when an orientation hidden from takers brought a part
// of it.
export const getListedTotal = (
  members: readonly CompassSideMember[],
  value = 0,
): number => {
  const total = members.reduce((sum, { pull }) => sum + (pull ?? 0), 0);

  return Math.abs(total - value) < TOLERANCE ? value : total;
};
