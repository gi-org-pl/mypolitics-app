import { Avatar } from "@gi-org-pl/athena";
import type { CSSProperties } from "react";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import {
  AVATAR_IMAGE_FIT_CLASS_NAMES,
  AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME,
} from "@/constants/image";
import { MATCH_BAND_CLASS_NAMES } from "@/constants/results";
import { toAvatarRendererProps } from "@/utils/avatar/toAvatarRendererProps";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getImageKind } from "@/utils/url/getImageKind";

import {
  RING_IMAGE_CLASS_NAME,
  RING_OVERLAP,
  RING_TRACK_CLASS_NAME,
} from "./ResultRing.constants";
import type { ResultRingProps } from "./ResultRing.types";

// The ring around a result's image: an arc as long as the confidence, in the
// colour of its band, over a track, with the orientation's avatar or image
// inside - in the result header and wherever a result is previewed. A picture
// lies on a dark base; a glyph - an icon - on the orientation's colour, as
// every other place draws it. An image that fails to load leaves the base of
// the placeholder.
export const ResultRing = ({
  confidence,
  band,
  imageUrl,
  avatar,
  color,
}: ResultRingProps) => {
  const glyphColor =
    getImageKind(imageUrl) === "glyph" ? getSafeColor(color) : undefined;

  return (
    <div
      className={`relative size-[65px] shrink-0 ${MATCH_BAND_CLASS_NAMES[band]}`}
    >
      {avatar ? (
        <div
          data-testid="results-header-avatar"
          className={RING_IMAGE_CLASS_NAME}
        >
          <AvatarRenderer
            {...toAvatarRendererProps(avatar)}
            color={color}
            size="fill"
          />
        </div>
      ) : imageUrl ? (
        <Avatar
          src={imageUrl}
          dataTestId="results-header-image"
          className={`${RING_IMAGE_CLASS_NAME} bg-gi-dark-ash ${glyphColor ? "has-[>img]:bg-(--ring-image-color)" : "has-[>img]:bg-gi-dark-primary"} ${AVATAR_WITHOUT_PLACEHOLDER_CLASS_NAME} ${AVATAR_IMAGE_FIT_CLASS_NAMES[getImageKind(imageUrl)]}`}
          style={
            glyphColor
              ? ({ "--ring-image-color": glyphColor } as CSSProperties)
              : undefined
          }
        />
      ) : (
        <div
          data-testid="results-header-image-placeholder"
          className={`${RING_IMAGE_CLASS_NAME} bg-gi-dark-ash`}
        />
      )}
      <svg
        aria-hidden="true"
        data-testid="results-header-ring"
        viewBox="0 0 65 65"
        className="absolute inset-0 size-full"
      >
        <circle
          data-testid="results-header-ring-track"
          cx="32.5"
          cy="32.5"
          r="30"
          pathLength={100}
          strokeDasharray={`${RING_OVERLAP} ${confidence - 2 * RING_OVERLAP} ${100 - confidence + RING_OVERLAP}`}
          strokeWidth="5"
          className={RING_TRACK_CLASS_NAME}
        />
        <circle
          data-testid="results-header-ring-arc"
          cx="32.5"
          cy="32.5"
          r="30"
          pathLength={100}
          strokeDasharray={`${confidence} 100`}
          strokeWidth="5"
          className="fill-none stroke-current"
        />
      </svg>
    </div>
  );
};
