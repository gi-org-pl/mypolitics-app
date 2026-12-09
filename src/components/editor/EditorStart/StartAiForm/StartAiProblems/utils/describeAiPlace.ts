import type { I18n } from "@lingui/core";

import type { AiReplyPlace } from "@/types/ai-authoring";

import {
  ANSWER_PLACE_MESSAGE,
  PLACE_MESSAGES,
  QUIZ_PLACE_MESSAGE,
} from "../StartAiProblems.constants";

// Where in the quiz a problem is, as the author counts: the part and its
// number from 1, and for an answer its question too. No place is the quiz.
export const describeAiPlace = (
  place: AiReplyPlace | undefined,
  i18n: I18n,
): string => {
  if (!place) return i18n._(QUIZ_PLACE_MESSAGE);

  const number = place.index + 1;

  if (place.answer === undefined) {
    return i18n._(PLACE_MESSAGES[place.list](number));
  }

  return i18n._(ANSWER_PLACE_MESSAGE(number, place.answer + 1));
};
