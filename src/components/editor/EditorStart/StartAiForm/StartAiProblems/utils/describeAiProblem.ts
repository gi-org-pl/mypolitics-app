import type { I18n } from "@lingui/core";

import type { AiReplyProblem } from "@/types/ai-authoring";

import {
  PART_PROBLEM_MESSAGES,
  REPLY_PROBLEM_MESSAGES,
  WHOLE_PART_MESSAGE,
} from "../StartAiProblems.constants";
import { describeAiPlace } from "./describeAiPlace";

// One problem of a reply in words, for the author and for the assistant
// alike: a problem of the whole reply as a sentence; any other as its place
// and what is wrong there, naming the field and quoting the value, so the
// assistant can find it.
export const describeAiProblem = (
  problem: AiReplyProblem,
  i18n: I18n,
): string => {
  const { code, place, field = "", value = "" } = problem;
  const sentence = REPLY_PROBLEM_MESSAGES[code];

  if (sentence && !place && !field) {
    return i18n._(sentence({ field, value }));
  }

  const what = field
    ? i18n._(PART_PROBLEM_MESSAGES[code]({ field, value }))
    : i18n._(WHOLE_PART_MESSAGE(value));

  return `${describeAiPlace(place, i18n)}: ${what}`;
};
