import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { ModuleFootControl } from "@/components/shared/ModuleFootControl/ModuleFootControl";
import { INFO_DIALOG_TEXT_CLASS_NAME } from "@/constants/dialog";

import type { OrientationDetailsDialogBodyProps } from "../OrientationDetailsDialog.types";

// The description box of the card, in the frame of a result module card: the
// short description, and at the foot the module's control that unfolds the
// long one in place. With no long description there is no control. The text
// describes the dialog; it is the author's, drawn as text, line breaks kept.
export const OrientationDetailsDialogBody = ({
  descriptionId,
  details,
}: OrientationDetailsDialogBodyProps) => {
  const { t } = useLingui();
  const [isExpanded, setExpanded] = useState(false);
  const text =
    isExpanded && details.longText ? details.longText : details.shortText;

  return (
    <div
      data-testid="orientation-details-body"
      className="flex w-full min-w-0 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gi-ash ring-inset"
    >
      <AnimatedHeight>
        <p
          id={descriptionId}
          className={`${INFO_DIALOG_TEXT_CLASS_NAME} mt-0 p-4 whitespace-pre-line wrap-break-word`}
        >
          {text}
        </p>
      </AnimatedHeight>
      {details.longText && (
        <div className="flex border-t border-gi-ash">
          <ModuleFootControl
            label={isExpanded ? t`Pokaż krótki opis` : t`Pokaż pełny opis`}
            isExpanded={isExpanded}
            isQuiet={!isExpanded}
            onClick={() => setExpanded((current) => !current)}
          />
        </div>
      )}
    </div>
  );
};
