// The place, among values, of the one in the lead: the highest, the first
// of them when several have it.
export const getLeaderPlace = (values: readonly number[]): number =>
  values.indexOf(Math.max(...values));
