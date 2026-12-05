import { COMPASS_HALO_AREA } from "@/constants/results";
import type { DoneQuestion } from "@/types/checkpoint";
import type { PlanePoint } from "@/types/compass";
import type { Survey } from "@/types/survey";
import { getPolygonArea } from "@/utils/compass/geometry/getPolygonArea";

import { getChoiceContributions } from "./getChoiceContributions";
import { getRegionDraws } from "./getRegionDraws";
import { getRegionPolygon } from "./getRegionPolygon";
import { smoothRegion } from "./smoothRegion";

// The uncertainty region of a result's position on the compass, computed
// from the result's own answers: a bootstrap over its questions (a skipped
// question counts as unknown, see `getRegionDraws`), the polygon that holds
// 80% of the draws (`getRegionPolygon`), smoothed (`smoothRegion`). The
// points are in compass units, the coordinates of `getNolanPosition`. Null
// when the map draws its standard halo instead: for a quiz without a compass,
// with too few draws, or when the region would be smaller than the halo.
//
// `doneQuestions` is the whole quiz, as `getResultQuestions` gives it, and
// `seed` is the result's identifier: one result always gives the same
// region. The computation takes a few milliseconds; run it once per result.
export const getCompassRegion = (
  survey: Pick<Survey, "orientations" | "categories" | "axes">,
  doneQuestions: readonly DoneQuestion[],
  prioritizedCategoryIds: readonly string[],
  seed: string,
): PlanePoint[] | null => {
  const contributions = getChoiceContributions(
    survey,
    doneQuestions,
    prioritizedCategoryIds,
  );

  if (!contributions) return null;

  const region = smoothRegion(
    getRegionPolygon(getRegionDraws(contributions, seed)),
  );

  // The halo is compared with the region that is drawn, after smoothing,
  // which can make a polygon just above the halo's area smaller than it.
  return getPolygonArea(region) < COMPASS_HALO_AREA ? null : region;
};
