import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import checkIcon from "@/assets/icons/check.svg";
import linkIcon from "@/assets/icons/link.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "@/constants/forced-colors";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ACTION_CLASS_NAME } from "./SummaryActions.constants";
import type { SummaryActionsProps } from "./SummaryActions.types";

// The actions of a running comparison: save it as a link - the one filled
// control, which says in place that the link was copied - and end it. They
// stand in a column beside the text, and in a row while the summary is
// narrow.
export const SummaryActions = ({
  isLinkCopied = false,
  onSaveLink,
  onEnd,
  endLabel,
}: SummaryActionsProps) => {
  const { t } = useLingui();

  return (
    <div className="flex flex-row flex-wrap gap-2 @2xl:flex-col @2xl:items-stretch">
      {onSaveLink && (
        <Button
          type="primary"
          variant="primary"
          size="small"
          className={`${ACTION_CLASS_NAME} ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
          LeftIcon={
            <span
              className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-5 mask-contain`}
              style={getIconMaskStyle(isLinkCopied ? checkIcon : linkIcon)}
            />
          }
          onClick={onSaveLink}
        >
          {isLinkCopied ? t`Link skopiowany` : t`Zapisz jako link`}
        </Button>
      )}
      <Button
        type="ghost"
        variant="primary"
        size="small"
        className={`${ACTION_CLASS_NAME} bg-gi-dark-ash hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
        onClick={onEnd}
      >
        {endLabel ?? t`Cofnij porównanie`}
      </Button>
    </div>
  );
};
