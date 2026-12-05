import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import type { AxisEntry } from "@/types/axis";

// The leader of the illustrated ranking, and the others under it.
export const ARCHETYPE_LEADER: AxisEntry = {
  orientation: PLACEHOLDER_ORIENTATIONS.green,
  value: 85,
};

export const ARCHETYPE_RANKING: AxisEntry[] = [
  { orientation: PLACEHOLDER_ORIENTATIONS.orange, value: 55 },
  { orientation: PLACEHOLDER_ORIENTATIONS.purple, value: 30 },
];
