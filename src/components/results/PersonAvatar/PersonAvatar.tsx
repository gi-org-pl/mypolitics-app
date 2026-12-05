import type { CSSProperties } from "react";

import personGlyph from "@/assets/icons/person-glyph.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { IMAGE_FIT_CLASS_NAMES } from "@/constants/image";
import { PersonKind } from "@/types/comparison";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { getImageKind } from "@/utils/url/getImageKind";
import { useUrlFailure } from "@/utils/url/useUrlFailure";

import {
  PERSON_AVATAR_SIZE_CLASS_NAMES,
  PERSON_GLYPH_SIZE_CLASS_NAMES,
} from "./PersonAvatar.constants";
import type { PersonAvatarProps } from "./PersonAvatar.types";

// A person of a comparison as a disc with the primary outline, read out by
// their name. The taker is the filled primary disc with the white person
// glyph; a friend is the person glyph on their own tint; an orientation is
// its image on its colour. A disc with no colour gets the grey one a bar has,
// and an image that fails to load leaves the disc alone.
export const PersonAvatar = ({
  person,
  size = "regular",
}: PersonAvatarProps) => {
  const { hasFailed, markFailed } = useUrlFailure(person.imageUrl);
  const isTaker = person.kind === PersonKind.Taker;
  const color = isTaker ? undefined : getSafeColor(person.color);
  const imageUrl =
    person.kind === PersonKind.Orientation && !hasFailed
      ? person.imageUrl
      : undefined;
  const fill = isTaker
    ? "bg-gi-primary text-white"
    : `${color ? "bg-(--person-color)" : "bg-gi-dark-gray"} text-gi-primary`;

  return (
    <span
      role="img"
      aria-label={person.name}
      data-testid="person-avatar"
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gi-primary ${PERSON_AVATAR_SIZE_CLASS_NAMES[size]} ${fill}`}
      style={color ? ({ "--person-color": color } as CSSProperties) : undefined}
    >
      {person.kind === PersonKind.Orientation ? (
        imageUrl && (
          <img
            src={imageUrl}
            alt=""
            className={`size-full ${IMAGE_FIT_CLASS_NAMES[getImageKind(imageUrl)]}`}
            onError={markFailed}
          />
        )
      ) : (
        <span
          className={`${ICON_MASK_CLASS_NAME} mask-contain forced-colors:bg-[color:CanvasText] ${PERSON_GLYPH_SIZE_CLASS_NAMES[size]}`}
          style={getIconMaskStyle(personGlyph)}
        />
      )}
    </span>
  );
};
