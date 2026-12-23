import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { IMAGE_FIT_CLASS_NAMES } from "@/constants/image";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import { getSafeColor } from "@/utils/color/getSafeColor";
import { getImageKind } from "@/utils/url/getImageKind";

import { AxisPersonDisc } from "../AxisPersonDisc/AxisPersonDisc";
import type { AxisGroupMarkerProps } from "./AxisGroupMarker.types";

// One person of a group on a bar: the 22 px disc of a comparison without the
// line and the hatch, which pile up with several people - a friend as the
// person glyph on their tint, anyone else as their avatar, or else as their
// image on their colour. It is decoration: the bar's description names
// everyone.
export const AxisGroupMarker = ({
  orientation,
  position,
}: AxisGroupMarkerProps) => {
  const color = getSafeColor(orientation.color);

  if (orientation.type === "person") {
    return (
      <AxisPersonDisc
        color={color}
        testId="universal-axis-group-marker"
        style={{ "--axis-position": `${position}%` } as CSSProperties}
      />
    );
  }

  return (
    <div
      data-testid="universal-axis-group-marker"
      className={`absolute top-[5px] left-[clamp(0px,calc(var(--axis-position)-11px),calc(100%-22px))] flex size-[22px] overflow-hidden rounded-full border border-gi-primary ${MOVE_CLASS_NAME} ${color ? "bg-(--axis-color)" : "bg-gi-dark-gray"}`}
      style={
        {
          "--axis-position": `${position}%`,
          ...(color ? { "--axis-color": color } : {}),
        } as CSSProperties
      }
    >
      {orientation.avatar && (
        <OrientationAvatar
          avatar={orientation.avatar}
          color={orientation.color}
          size="fill"
        />
      )}
      {!orientation.avatar && orientation.imageUrl && (
        <img
          src={orientation.imageUrl}
          alt=""
          className={`size-full ${IMAGE_FIT_CLASS_NAMES[getImageKind(orientation.imageUrl)]}`}
        />
      )}
    </div>
  );
};
