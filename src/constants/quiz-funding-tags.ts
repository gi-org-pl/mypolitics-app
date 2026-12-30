import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { FUNDING_MARKS, type FundingMarksSet } from "@/constants/funding";
import {
  QUIZ_OPTION_COLORS,
  type QuizIconOption,
} from "@/constants/quiz-filters";
import type { QUIZ_FUNDING_TAG_PREFIX } from "@/constants/quiz-tags";
import type { QuizOptionIcon } from "@/types/quiz-filters";
import type { QuizFundingTag } from "@/types/quiz-tags";

// The second kind of special tag: the programme that paid for the quiz, whose
// marking its landing page shows. Kept apart from QUIZ_SPECIAL_TAGS, since a
// funding tag puts the quiz in no place of the app. The ids are stored in the
// same list as the other tags, so none repeats there. A new programme is one
// entry here and its marking.
export const QUIZ_FUNDING_TAGS = {
  "funding-fm": {
    label: msg`Fundusz Młodzieżowy`,
    icon: {
      kind: "set",
      id: "fa-building-columns",
      color: QUIZ_OPTION_COLORS.greyBlue,
    },
    marks: FUNDING_MARKS.fm,
  },
  "funding-proo": {
    label: msg`PROO`,
    icon: {
      kind: "set",
      id: "fa-building-columns",
      color: QUIZ_OPTION_COLORS.green,
    },
    marks: FUNDING_MARKS.proo,
  },
} satisfies Record<
  `${typeof QUIZ_FUNDING_TAG_PREFIX}${string}`,
  { label: MessageDescriptor; icon: QuizOptionIcon; marks: FundingMarksSet }
>;

// The funding tags as options, in the order of QUIZ_FUNDING_TAGS.
export const QUIZ_FUNDING_TAG_OPTIONS: QuizIconOption<QuizFundingTag>[] = (
  Object.keys(QUIZ_FUNDING_TAGS) as QuizFundingTag[]
).map((value) => {
  const { label, icon } = QUIZ_FUNDING_TAGS[value];

  return { value, label, icon };
});
