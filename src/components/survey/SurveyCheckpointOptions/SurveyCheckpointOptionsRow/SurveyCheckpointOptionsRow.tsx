import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { SurveyAnswerShortcut } from "@/components/survey/SurveyAnswerShortcut/SurveyAnswerShortcut";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { ROW_CLASS_NAME } from "./SurveyCheckpointOptionsRow.constants";
import type { SurveyCheckpointOptionsRowProps } from "./SurveyCheckpointOptionsRow.types";

// One option of a puzzle: a button with the mark of an orientation, then its
// name. The name is the whole name of the button - the mark is decoration and
// is hidden from assistive technology. A long name wraps and is never cut.
//
// The mark is the one every list of orientations draws (`OrientationAvatar`,
// 24 px): an icon whole and at its own size on the colour, a picture covering
// it, and the colour alone while the image loads or when it fails.
export const SurveyCheckpointOptionsRow = ({
  orientation,
  onSelect,
  shortcut,
  isShortcutShown = false,
}: SurveyCheckpointOptionsRowProps) => (
  <button
    type="button"
    aria-keyshortcuts={shortcut === undefined ? undefined : String(shortcut)}
    className={ROW_CLASS_NAME}
    onClick={() => onSelect(orientation)}
  >
    <span
      aria-hidden="true"
      data-testid="survey-checkpoint-options-image"
      className="flex shrink-0"
    >
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        avatar={orientation.avatar}
        color={orientation.color}
      />
    </span>
    <span className="min-w-0 grow wrap-break-word">
      {toSingleLine(orientation.name)}
    </span>
    {isShortcutShown && shortcut !== undefined && (
      <SurveyAnswerShortcut label={shortcut} />
    )}
  </button>
);
