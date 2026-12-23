import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { isCoverageEnough } from "@/utils/comparison/orientation/isCoverageEnough";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toSingleLine } from "@/utils/text/toSingleLine";

import type { OrientationListItemProps } from "./OrientationListItem.types";

// One orientation of the list: its mark - a disc in its colour with its image
// on it - its name, and, when known, the agreement a comparison with it would
// give and, for one that answers less than 80% of the quiz, how many
// questions it answers. The whole row is the control that picks it. The name
// is written in full, on as many lines as it takes; a chevron at the end
// says the row leads on, as the design draws it.
export const OrientationListItem = ({
  orientation: { id, name, imageUrl, color, avatar },
  score,
  coverage,
  onPick,
}: OrientationListItemProps) => {
  const { t } = useLingui();
  const isPartial = coverage !== undefined && !isCoverageEnough(coverage);
  const nameId = useId();
  const coverageId = useId();
  const scoreId = useId();
  const detailsIds = [
    isPartial ? coverageId : undefined,
    score !== undefined ? scoreId : undefined,
  ].filter((detailId) => detailId !== undefined);

  return (
    <button
      type="button"
      aria-labelledby={nameId}
      aria-describedby={
        detailsIds.length > 0 ? detailsIds.join(" ") : undefined
      }
      className={`flex min-h-12 w-full min-w-0 cursor-pointer items-center gap-2 rounded-3xl border border-gi-ash px-3.75 py-2.75 text-left hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
      onClick={() => onPick(id)}
    >
      <OrientationAvatar imageUrl={imageUrl} color={color} avatar={avatar} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          id={nameId}
          data-testid="orientation-name"
          className="min-w-0 text-base leading-5 font-bold wrap-break-word text-gi-primary"
        >
          {toSingleLine(name)}
        </span>
        {isPartial && (
          <span
            id={coverageId}
            className="text-sm leading-5 text-gi-light-primary"
          >
            {t`Odpowiedzi na ${coverage.answered} z ${plural(coverage.total, { one: "# pytania", few: "# pytań", many: "# pytań", other: "# pytania" })}`}
          </span>
        )}
      </span>
      {score !== undefined && (
        <span
          id={scoreId}
          className="shrink-0 text-base leading-5 font-bold text-gi-primary"
        >
          {score}%
        </span>
      )}
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} h-1.5 w-2.5 shrink-0 -rotate-90 mask-contain`}
        style={getIconMaskStyle(chevronDownIcon)}
      />
    </button>
  );
};
