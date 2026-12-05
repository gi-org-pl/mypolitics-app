import { RANDOM_FILL_SOURCE } from "@/constants/debug";
import type { AnswerPicker } from "@/types/debug";

import { pickOrientationAnswer } from "./pickOrientationAnswer";
import { pickRandomAnswer } from "./pickRandomAnswer";

// The picker of an auto-fill source: random answers, or the answers of the
// orientation with that identifier.
export const toAnswerPicker = (source: string): AnswerPicker =>
  source === RANDOM_FILL_SOURCE
    ? (question) => pickRandomAnswer(question)
    : (question) => pickOrientationAnswer(question, source);
