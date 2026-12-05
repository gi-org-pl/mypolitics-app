import { describe, expect, it } from "vitest";

import { MOCK_ID_SUFFIXES } from "@/constants/quiz-mocks";
import { MOCKED_QUIZ_PROJECT_IDS } from "@/constants/survey";
import { toMockId } from "@/services/api/utils/mock/toMockId";

import { loadTemporaryMockedQuizzes } from "./index";
import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";

describe("TEMPORARY_MOCKED_QUIZZES", () => {
  it("names the quizzes of MOCKED_QUIZ_PROJECT_IDS, each with the project the mock makes for it", () => {
    expect(
      Object.fromEntries(
        Object.entries(TEMPORARY_MOCKED_QUIZZES).map(
          ([slug, { legacySurveyId }]) => [
            slug,
            toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project),
          ],
        ),
      ),
    ).toEqual(MOCKED_QUIZ_PROJECT_IDS);
  });

  it("is what loadTemporaryMockedQuizzes loads", async () => {
    await expect(loadTemporaryMockedQuizzes()).resolves.toBe(
      TEMPORARY_MOCKED_QUIZZES,
    );
  });
});
