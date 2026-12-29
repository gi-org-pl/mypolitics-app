import {
  SAMPLE_ANSWER_MAX_POINTS,
  SAMPLE_ANSWERS,
} from "@/constants/module-scene";

// Sample answers, given as places on the answer scale, as the part of the
// points of its question each of them gave.
export const toShares = (answers: readonly number[]): number[] =>
  answers.map(
    (answer) => SAMPLE_ANSWERS[answer].points / SAMPLE_ANSWER_MAX_POINTS,
  );
