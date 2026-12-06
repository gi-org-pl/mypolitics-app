import { Badge } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import {
  STATUS_BADGE_TYPES,
  STATUS_LABEL_TEXTS,
} from "./QuizStatusPill.constants";
import type { QuizStatusPillProps } from "./QuizStatusPill.types";
import { toQuizStatusLabel } from "./utils/toQuizStatusLabel";

// The review status of a quiz in the words of the author's own list. The
// list of the panel knows the status only; the review view adds the note
// and the visibility ("Do poprawy", "Tylko z linkiem").
export const QuizStatusPill = ({
  status,
  hasNote,
  isPublic,
}: QuizStatusPillProps) => {
  const { i18n } = useLingui();
  const label = toQuizStatusLabel(status, { hasNote, isPublic });

  return (
    <Badge
      size="small"
      variant="secondary"
      type={STATUS_BADGE_TYPES[label]}
      className="shrink-0 whitespace-nowrap"
    >
      {i18n._(STATUS_LABEL_TEXTS[label])}
    </Badge>
  );
};
