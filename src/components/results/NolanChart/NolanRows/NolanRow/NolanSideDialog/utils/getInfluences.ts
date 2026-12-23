import type { CompassSideMember } from "@/types/results";

// The influence of each orientation of a side's dialog on the axis, as a
// whole percentage: the pulls rounded so that together they give the rounded
// total. Each is rounded down, and what is missing goes, one by one, to the
// largest fractions, the first listed among equal ones. An orientation
// without a pull has no influence.
export const getInfluences = (
  members: readonly CompassSideMember[],
  total: number,
): (number | undefined)[] => {
  const pulls = members.map(({ pull }) => pull ?? 0);
  const rounded = pulls.map(Math.floor);
  const missing =
    Math.round(total) - rounded.reduce((sum, value) => sum + value, 0);

  const raised = pulls
    .map((pull, index) => ({ index, fraction: pull - rounded[index] }))
    .filter(({ index }) => members[index].pull !== undefined)
    .sort((a, b) => b.fraction - a.fraction)
    .slice(0, Math.max(missing, 0))
    .map(({ index }) => index);

  return members.map(({ pull }, index) =>
    pull === undefined
      ? undefined
      : rounded[index] + (raised.includes(index) ? 1 : 0),
  );
};
