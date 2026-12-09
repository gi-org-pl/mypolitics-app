import type { I18n } from "@lingui/core";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { FIX_REQUEST_MESSAGE } from "../StartAiProblems.constants";
import { describeAiProblem } from "./describeAiProblem";

// The message the author sends back to the assistant: what the editor
// refused, every problem on a line of its own, and the request for the whole
// quiz again in one block.
export const toAiFixRequest = (
  problems: readonly AiReplyProblem[],
  i18n: I18n,
): string =>
  [
    i18n._(FIX_REQUEST_MESSAGE),
    ...problems.map((problem) => `- ${describeAiProblem(problem, i18n)}`),
  ].join("\n");
