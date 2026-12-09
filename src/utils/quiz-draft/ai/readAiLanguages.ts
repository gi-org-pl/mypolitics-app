import { AI_DEFAULT_LANGUAGE } from "@/constants/ai-authoring";
import { QUIZ_LANGUAGES } from "@/constants/quiz-languages";
import type { AiReplyProblem } from "@/types/ai-authoring";
import type { QuizDraft } from "@/types/quiz-draft";
import { isRecord } from "@/utils/object/isRecord";

import { quoteReplyValue } from "./quoteReplyValue";

const DEFAULT_LANGUAGES = {
  default: AI_DEFAULT_LANGUAGE,
  supported: [AI_DEFAULT_LANGUAGE],
};

// The languages of a reply's quiz: Polish when it names none, else the main
// one and those it is written in, each a language the editor offers. The
// main one is always among them.
export const readAiLanguages = (
  value: unknown,
  problems: AiReplyProblem[],
): QuizDraft["languages"] => {
  if (value === undefined || value === null) return DEFAULT_LANGUAGES;

  const known = Object.keys(QUIZ_LANGUAGES);
  const main = isRecord(value) ? value.default : undefined;
  const supported = isRecord(value) ? (value.supported ?? [main]) : undefined;

  if (
    typeof main !== "string" ||
    !Array.isArray(supported) ||
    !supported.every((each) => typeof each === "string")
  ) {
    problems.push({
      code: "invalid-field",
      field: "languages",
      value: quoteReplyValue(value),
    });

    return DEFAULT_LANGUAGES;
  }

  const languages = [...new Set([main, ...(supported as string[])])];
  const unknown = languages.find((each) => !known.includes(each));

  if (unknown !== undefined) {
    problems.push({
      code: "unknown-value",
      field: "languages",
      value: quoteReplyValue(unknown),
    });

    return DEFAULT_LANGUAGES;
  }

  return { default: main, supported: languages };
};
