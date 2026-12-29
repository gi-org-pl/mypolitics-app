import { findWholePhrases } from "@/utils/text/findWholePhrases";

const REST_OF_QUESTION = /^[^.!?]*\?/;

export const getExplanationPreview = (
  explanation: string,
  triggerPhrases: string[],
  ellipsis: string,
): string | undefined => {
  const firstTrigger = findWholePhrases(explanation, triggerPhrases).at(0);

  // A trigger phrase that stands in a question defines nothing.
  if (
    !firstTrigger ||
    REST_OF_QUESTION.test(explanation.slice(firstTrigger.end))
  )
    return undefined;

  return `${explanation.slice(0, firstTrigger.end)}${ellipsis}`;
};
