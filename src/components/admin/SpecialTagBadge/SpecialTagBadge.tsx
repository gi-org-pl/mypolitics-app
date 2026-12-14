import { Badge } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";

import type { SpecialTagBadgeProps } from "./SpecialTagBadge.types";

// A special tag of a quiz in a list of the panel: an outlined pill of the
// size of the status pill beside it, with the tag's picture and its name, so
// that it is told apart from the filled status at a glance.
export const SpecialTagBadge = ({ tag }: SpecialTagBadgeProps) => {
  const { i18n } = useLingui();
  const { label, icon } = QUIZ_SPECIAL_TAGS[tag];

  return (
    <Badge
      size="small"
      variant="outlined"
      LeftIcon={
        <span className="me-1 flex size-4 shrink-0">
          <QuizOptionPicture icon={icon} />
        </span>
      }
      className="shrink-0 whitespace-nowrap"
    >
      {i18n._(label)}
    </Badge>
  );
};
