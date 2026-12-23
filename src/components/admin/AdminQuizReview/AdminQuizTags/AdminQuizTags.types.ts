import type { MessageDescriptor } from "@lingui/core";

import type { QuizIconOption } from "@/constants/quiz-filters";
import type { AdminFailure, AdminSurvey } from "@/types/admin";
import type { QuizFundingTag, QuizSpecialTag } from "@/types/quiz-tags";

export interface AdminQuizTagsProps {
  tags: string[]; // the tags of the quiz, as shown while they are saved
  failure?: AdminFailure; // why the last save failed
  heroElsewhere?: AdminSurvey[]; // the other published quizzes tagged hero
  onToggle: (tag: string) => void;
}

// One topic the review offers: a topic of the dictionary, chosen or not, or
// a tag of the quiz the dictionary does not know, which has no name.
export interface AdminTagChip {
  value: string;
  label?: MessageDescriptor;
  isChosen: boolean;
  isDisabled: boolean;
}

// One special tag or funding tag the review offers, with its name and
// picture, on or off.
export type AdminSpecialTag = QuizIconOption<
  QuizSpecialTag | QuizFundingTag
> & {
  isOn: boolean;
  isDisabled: boolean;
};
