import { useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { INFO_DIALOG_TITLE_CLASS_NAME } from "@/constants/dialog";
import { getSafeColor } from "@/utils/color/getSafeColor";

import { ORIENTATION_TYPE_LABELS } from "../OrientationDetailsDialog.constants";
import type { OrientationDetailsDialogTitleProps } from "../OrientationDetailsDialog.types";

// The head of the card: a block tinted with the colour of the orientation -
// grey without one - holding its mark, its kind and its name. The kind is
// for the eye; the dialog reads it with its description, so that the dialog
// is named by the name alone.
export const OrientationDetailsDialogTitle = ({
  orientation,
  name,
}: OrientationDetailsDialogTitleProps) => {
  const { i18n } = useLingui();
  const typeLabel = ORIENTATION_TYPE_LABELS[orientation.type];
  const color = getSafeColor(orientation.color);

  return (
    <span
      data-testid="orientation-details-band"
      className={`flex items-center gap-3 rounded-2xl p-3 ${color ? "bg-(--orientation-color)/10" : "bg-gi-ash"} ${INFO_DIALOG_TITLE_CLASS_NAME}`}
      style={
        color ? ({ "--orientation-color": color } as CSSProperties) : undefined
      }
    >
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        color={orientation.color}
        size="regular"
      />
      <span className="flex min-w-0 flex-col">
        {typeLabel && (
          <span
            aria-hidden="true"
            className="text-xs leading-4 font-bold text-gi-dark-gray uppercase"
          >
            {i18n._(typeLabel)}
          </span>
        )}
        <span className="min-w-0 wrap-break-word">{name}</span>
      </span>
    </span>
  );
};
