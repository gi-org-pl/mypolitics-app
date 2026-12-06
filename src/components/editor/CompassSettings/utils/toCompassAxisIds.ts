import type { CompassAxisIds } from "../CompassSettings.types";

// The axis list of a compass with these sides, X first; none when the same
// axis would be both X and Y, which a compass refuses.
export const toCompassAxisIds = ({
  x,
  y,
}: CompassAxisIds): string[] | undefined => {
  if (x !== undefined && x === y) return undefined;

  return [x, y].filter((id): id is string => id !== undefined);
};
