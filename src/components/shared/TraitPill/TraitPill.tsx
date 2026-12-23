import { Avatar } from "@gi-org-pl/athena";
import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { HATCH_CLASS_NAME, HATCH_LIGHT_CLASS_NAME } from "@/constants/hatch";
import {
  AVATAR_IMAGE_FIT_CLASS_NAMES,
  IMAGE_FIT_CLASS_NAMES,
  PILL_IMAGE_CLASS_NAMES,
} from "@/constants/image";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { isLightColor } from "@/utils/color/isLightColor";
import { toSingleLine } from "@/utils/text/toSingleLine";
import { getImageKind } from "@/utils/url/getImageKind";
import { useUrlFailure } from "@/utils/url/useUrlFailure";
import type { TraitPillProps } from "./TraitPill.types";
import { getPillHolder } from "./utils/getPillHolder";
import { useTraitDescription } from "./utils/useTraitDescription";

// One trait as a pill: its icon, then its name, on its colour. In a
// comparison it also says whose the trait is - an avatar of the other side,
// and hatching when only they hold it. It is a single item and not a list
// item: a parent that draws several puts each in an item of its own list.
// Given `onOpen` the whole pill is a button that opens the details of the
// trait, named by the pill's own text; it keeps its look and gains the focus
// outline and a darker body while hovered or pressed.
export const TraitPill = ({
  orientation,
  holder = "taker",
  otherOrientation,
  onOpen,
}: TraitPillProps) => {
  const name = toSingleLine(orientation.name);
  const pillHolder = getPillHolder(holder, otherOrientation);
  const isTheirs = pillHolder !== "taker";
  const isHatched = pillHolder === "other";
  const description = useTraitDescription(
    name,
    pillHolder,
    otherOrientation?.name,
  );
  const { hasFailed, markFailed } = useUrlFailure(orientation.imageUrl);

  const safeColor = getSafeColor(orientation.color);
  const isLight = isLightColor(safeColor);
  const hatchClassName = isLight ? HATCH_CLASS_NAME : HATCH_LIGHT_CLASS_NAME;
  const imageKind = getImageKind(orientation.imageUrl);
  // The other side's image lies on the colour of its border, and a glyph -
  // an icon - on the other side's own colour, as every other place draws it.
  const otherGlyphColor =
    getImageKind(otherOrientation?.imageUrl) === "glyph"
      ? getSafeColor(otherOrientation?.color)
      : undefined;

  const Root = onOpen ? "button" : "div";
  const rootProps = onOpen
    ? ({
        type: "button",
        onClick: onOpen,
        "aria-haspopup": "dialog",
      } as const)
    : {};

  return (
    <Root
      data-testid="trait-pill"
      data-holder={holder}
      {...rootProps}
      className={`flex max-w-full min-w-0 items-center ${onOpen ? `group cursor-pointer rounded-lg text-left ${FOCUS_CLASS_NAME}` : ""}`}
    >
      <div
        data-testid="trait-pill-body"
        className={`flex h-8 min-w-0 items-center gap-2 rounded-lg px-4 ${onOpen ? "transition-[filter] group-hover:brightness-90 group-active:brightness-75 motion-reduce:transition-none" : ""} ${safeColor ? "bg-(--trait-color)" : "bg-gi-dark-gray"} ${isLight ? "text-gi-primary" : "text-white"} ${isHatched ? hatchClassName : ""}`}
        style={
          safeColor
            ? ({ "--trait-color": safeColor } as CSSProperties)
            : undefined
        }
      >
        {orientation.avatar && (
          <span
            data-testid="trait-pill-orientation-avatar"
            className="-ml-2 flex shrink-0"
          >
            <OrientationAvatar
              avatar={orientation.avatar}
              color={orientation.color}
              size="pill"
            />
          </span>
        )}
        {!orientation.avatar && orientation.imageUrl && !hasFailed && (
          <img
            data-testid="trait-pill-image"
            src={orientation.imageUrl}
            alt=""
            onError={markFailed}
            className={`${PILL_IMAGE_CLASS_NAMES[imageKind]} shrink-0 ${IMAGE_FIT_CLASS_NAMES[imageKind]} ${isLight && imageKind === "glyph" ? "brightness-0" : ""}`}
          />
        )}
        <span
          aria-hidden={isTheirs || undefined}
          className="min-w-0 truncate text-base leading-5 font-bold"
        >
          {name}
        </span>
        {isTheirs && <span className="sr-only">{description}</span>}
      </div>
      {isTheirs && otherOrientation?.avatar && (
        <span
          data-testid="trait-pill-avatar"
          className={`-ml-[11px] flex size-[22px] shrink-0 overflow-hidden rounded-full border border-gi-primary ${FADE_IN_CLASS_NAME}`}
        >
          <OrientationAvatar
            avatar={otherOrientation.avatar}
            color={otherOrientation.color}
            size="fill"
          />
        </span>
      )}
      {isTheirs && !otherOrientation?.avatar && (
        <Avatar
          size="small"
          src={otherOrientation?.imageUrl}
          dataTestId="trait-pill-avatar"
          className={`-ml-[11px] size-[22px] shrink-0 rounded-full border border-gi-primary bg-gi-ash ${otherGlyphColor ? "has-[>img]:bg-(--trait-avatar-color)" : "has-[>img]:bg-gi-primary"} ${FADE_IN_CLASS_NAME} ${AVATAR_IMAGE_FIT_CLASS_NAMES[getImageKind(otherOrientation?.imageUrl)]}`}
          style={
            otherGlyphColor
              ? ({ "--trait-avatar-color": otherGlyphColor } as CSSProperties)
              : undefined
          }
        />
      )}
    </Root>
  );
};
