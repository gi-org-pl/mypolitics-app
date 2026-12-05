import { MOCK_ID_SUFFIXES } from "@/constants/quiz-mocks";
import type { BundleResultSection } from "@/services/api/schemas/quizBundle";
import type { MockResultSectionReply } from "@/types/quiz-mock";

import { toMockId } from "./toMockId";

const DEFAULT_COLUMN = "start";

// The result sections of an upload bundle as the API sends them once created
// (`GET /v1/survey/{id}/result-sections?lang=...`): each with the identifier
// the mock makes from the survey's, by its place
// (`MOCK_ID_SUFFIXES.resultSection`), the defaults the API fills in, and its
// texts in the language it is given - a text not written in it is left out, as
// the API leaves it out. The mock gives it the quiz's default language: the
// mocked quizzes are written in Polish only, and the mock refuses any other
// `lang` with a 400, as the API does for a language a survey is not written
// in, so the app asks again without one.
export const toMockSectionReplies = (
  sections: readonly BundleResultSection[],
  surveyId: string,
  language: string,
): MockResultSectionReply[] =>
  sections.map((section, index) => ({
    id: toMockId(surveyId, MOCK_ID_SUFFIXES.resultSection + index),
    type: section.type,
    position: section.position,
    column: section.column ?? DEFAULT_COLUMN,
    orientationIds: section.orientationIds ?? [],
    axisIds: section.axisIds ?? [],
    config: section.config ?? [],
    copies: (section.copies ?? []).flatMap(({ key, value }) => {
      const text = (value as Partial<Record<string, string>>)[language];

      return text === undefined ? [] : [{ key, value: text }];
    }),
  }));
