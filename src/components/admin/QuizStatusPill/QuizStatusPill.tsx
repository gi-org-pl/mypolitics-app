import { Badge } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { SURVEY_STATUS_LABELS } from "@/constants/admin";

import { STATUS_BADGE_TYPES } from "./QuizStatusPill.constants";
import type { QuizStatusPillProps } from "./QuizStatusPill.types";

// The review status of a quiz in the words of the author's own list: waiting
// in amber, published in green, a draft in grey.
export const QuizStatusPill = ({ status }: QuizStatusPillProps) => {
  const { i18n } = useLingui();

  return (
    <Badge
      size="small"
      variant="secondary"
      type={STATUS_BADGE_TYPES[status]}
      className="shrink-0 whitespace-nowrap"
    >
      {i18n._(SURVEY_STATUS_LABELS[status])}
    </Badge>
  );
};
