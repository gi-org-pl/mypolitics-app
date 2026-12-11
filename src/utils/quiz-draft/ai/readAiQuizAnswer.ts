import type { AiReplyContext } from "@/types/ai-authoring";
import type { AnswerDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";

import { readAiEffects } from "./readAiEffects";
import { readAiItem } from "./readAiItem";
import { readAiKeys } from "./readAiKeys";

// An answer of a question of a reply as an answer of the draft. Its effects
// without a weight take the answer's: its own, else its step's.
export const readAiQuizAnswer = (
  item: unknown,
  answer: number,
  question: number,
  context: AiReplyContext,
): AnswerDraft | undefined => {
  const place = { list: "questions" as const, index: question, answer };
  const read = readAiItem(item, place, context.problems);

  if (!read) return undefined;

  const keys = readAiKeys("answer", read, place, context);

  return {
    id: context.createId(),
    position: answer,
    effects: readAiEffects(read.effects, getAnswerWeight(keys), place, context),
    ...keys,
  };
};
