import {
  RESEARCH_PROBE_TAG,
  RESEARCH_PROBE_TIMEOUT_MS,
} from "@/constants/research-probe";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import { toRequestConfig } from "@/services/api/utils/request/toRequestConfig";
import { type Survey, SurveyLoadStatus } from "@/types/survey";
import { pickListedQuizzes } from "@/utils/quiz-list/pickListedQuizzes";
import { pickNewestSurvey } from "@/utils/survey/pickNewestSurvey";
import { parseItems } from "@/utils/zod/parseItems";

import { apiClient } from "./apiClient";
import { getSurvey } from "./getSurvey";

// The survey of a study to offer now: the newest published quiz with the
// tag, of those written in the language given. Every tagged quiz is read,
// since the list tells neither the day nor the languages of a quiz and comes
// in no order; as a rule there is one.
//
// It never rejects. No tagged quiz, a failed request and a late one are the
// same to the caller: there is nothing to offer.
export const getResearchProbe = async (
  language: string,
  signal?: AbortSignal,
): Promise<Survey | undefined> => {
  const options = { signal, timeoutMs: RESEARCH_PROBE_TIMEOUT_MS };

  try {
    const { data } = await apiClient.get<unknown>("/v1/survey", {
      ...toRequestConfig(options),
      params: { tags: RESEARCH_PROBE_TAG, lang: language },
    });
    const tagged = pickListedQuizzes(parseItems(data, quizListItemSchema));
    const results = await Promise.all(
      tagged.map(({ id }) => getSurvey(id, language, options)),
    );

    return pickNewestSurvey(
      results.flatMap((result) =>
        result.status === SurveyLoadStatus.Ready &&
        result.survey.supportedLanguages.includes(language)
          ? [result.survey]
          : [],
      ),
    );
  } catch {
    return undefined;
  }
};
