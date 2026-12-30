import type { AxisComparisonEntry, AxisScale } from "@/types/axis";
import { getComparisonShare } from "@/utils/axis/getComparisonShare";

import type { PlacedPerson } from "../UniversalAxis.types";

// Everybody of a group who has a place on the bar, in the order of the group.
export const placeGroup = (
  group: readonly AxisComparisonEntry[],
  isDoubleSided: boolean,
  scale?: AxisScale,
): PlacedPerson[] =>
  group.flatMap((person) => {
    const share = getComparisonShare(person, isDoubleSided, scale);

    return share ? [{ orientation: person.orientation, ...share }] : [];
  });
