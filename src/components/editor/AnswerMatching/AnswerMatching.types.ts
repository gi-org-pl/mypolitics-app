import type { SlotOrientation } from "@/components/shared/OrientationSlot/OrientationSlot.types";
import type { OrientationGroup } from "@/types/orientation";

// One answer the way its matching shows it, in the language the editor
// edits.
export interface MatchingAnswer {
  id: string;
  text: string; // "" while it has none
  step: string | null; // a step of ANSWER_STEPS, or null: a custom answer
  weight: number; // the answer's; its effects follow it
  orientations: readonly SlotOrientation[]; // the orientations it supports, in order
}

export interface AnswerMatchingProps {
  questionId: string; // names the answers' drop targets: "answer:<questionId>:<answerId>"
  answers: readonly MatchingAnswer[];
  groups: readonly OrientationGroup[]; // the quiz's orientations, for the picker
  onChange: (answerId: string, orientationIds: string[]) => void; // the answer's whole new list, from the picker or a pill's remove
}
