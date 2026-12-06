import type { AnswerListItem } from "../AnswerList.types";

// The answers whose step an answer above them already has. Two answers with
// the same step are allowed; the second one is flagged. Custom answers have
// no step and are never flagged.
export const findRepeatedSteps = (answers: readonly AnswerListItem[]) => {
  const seen = new Set<string>();
  const repeated = new Set<string>();

  for (const { id, step } of answers) {
    if (step === null) continue;
    if (seen.has(step)) repeated.add(id);
    seen.add(step);
  }

  return repeated;
};
