import type { OrientationGroup } from "@/types/orientation";

import type { MatchingAnswer } from "../AnswerMatching.types";

export interface MatchBlockProps {
  questionId: string;
  answer: MatchingAnswer;
  groups: readonly OrientationGroup[];
  isFlagged: boolean; // no answer of the question supports an orientation
  isPhone: boolean; // the picker is a sheet from the bottom
  onChange: (orientationIds: string[]) => void; // the answer's whole new list
}
