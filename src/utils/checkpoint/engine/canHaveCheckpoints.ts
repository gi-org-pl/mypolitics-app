import {
  CHECKPOINT_MIN_DONE,
  CHECKPOINT_MIN_LEFT,
} from "@/constants/checkpoint";
import type { Survey } from "@/types/survey";

// Whether the quiz is long enough for a checkpoint: a card needs questions
// done before it and questions left after it.
export const canHaveCheckpoints = ({
  questions,
}: Pick<Survey, "questions">): boolean =>
  questions.length >= CHECKPOINT_MIN_DONE + CHECKPOINT_MIN_LEFT;
