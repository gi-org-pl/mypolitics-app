import type { Orientation } from "@/types/orientation";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { ArchetypeEntry } from "../../../Archetype.types";
import { PREVIEW_IMAGES } from "../ArchetypeRankingPreview.constants";

// The first orientations of the ranking that have something to draw: an avatar
// or an image. An address that failed to load counts as no address: the entry
// is skipped before the preview is cut, so the next one takes its place.
export const getPreviewImages = (
  ranking: ArchetypeEntry[],
  failedUrls: string[] = [],
): (Orientation & { imageUrl: string })[] =>
  ranking
    .map(({ orientation }) => ({
      ...orientation,
      imageUrl: toSingleLine(orientation?.imageUrl),
    }))
    .filter(
      ({ avatar, imageUrl }) =>
        avatar || (imageUrl !== "" && !failedUrls.includes(imageUrl)),
    )
    .slice(0, PREVIEW_IMAGES);
