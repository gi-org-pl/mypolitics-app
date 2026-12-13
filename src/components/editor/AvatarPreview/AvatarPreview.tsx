import { useLingui } from "@lingui/react/macro";

import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import { CompassMap } from "@/components/shared/CompassMap/CompassMap";
import { ResultRing } from "@/components/shared/ResultRing/ResultRing";
import { getMatchBand } from "@/utils/results/getMatchBand";

import {
  PREVIEW_CARD_CLASS_NAME,
  PREVIEW_COMPASS_POINT,
  PREVIEW_COMPASS_QUADRANTS,
  PREVIEW_CONFIDENCE,
  PREVIEW_RANKING_VALUE,
} from "./AvatarPreview.constants";
import type { AvatarPreviewProps } from "./AvatarPreview.types";
import { AvatarPreviewSizes } from "./AvatarPreviewSizes/AvatarPreviewSizes";

// The orientation's look where takers will see it - its avatar, or its
// icon or image on the disc of its colour: at 96, 48 and 32 px, and in the
// real components of a result - the ring of the result header, a row of the
// ranking and a marker on the compass. It is one picture for assistive
// technology, named as a preview.
export const AvatarPreview = ({ look, color, name }: AvatarPreviewProps) => {
  const { t } = useLingui();
  const orientation = {
    id: "avatar-preview",
    type: "other" as const,
    name,
    color,
    ...look,
  };

  return (
    <div
      role="img"
      aria-label={t`Podgląd awatara`}
      className="flex w-full min-w-0 flex-col gap-2 rounded-2xl bg-gi-ash p-3"
    >
      <div className="flex w-full flex-wrap items-end justify-between gap-3">
        <AvatarPreviewSizes look={look} color={color} />
        <div className={`w-30 shrink-0 ${PREVIEW_CARD_CLASS_NAME}`}>
          <CompassMap
            quadrants={PREVIEW_COMPASS_QUADRANTS}
            position={null}
            otherOrientation={orientation}
            otherPosition={PREVIEW_COMPASS_POINT}
          />
        </div>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <div
          className={`flex min-w-0 grow items-center gap-3 ${PREVIEW_CARD_CLASS_NAME}`}
        >
          <ResultRing
            confidence={PREVIEW_CONFIDENCE}
            band={getMatchBand(PREVIEW_CONFIDENCE)}
            avatar={look.avatar}
            imageUrl={look.imageUrl}
            color={color}
          />
          <span className="min-w-0 text-lg leading-6 font-bold wrap-break-word text-gi-primary">
            {name}
          </span>
        </div>
        <div className={`min-w-0 grow-2 basis-48 ${PREVIEW_CARD_CLASS_NAME}`}>
          <RankedRow entry={{ orientation, value: PREVIEW_RANKING_VALUE }} />
        </div>
      </div>
    </div>
  );
};
