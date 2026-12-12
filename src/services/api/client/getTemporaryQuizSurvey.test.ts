import { afterEach, describe, expect, it, vi } from "vitest";

import { loadTemporaryMockedQuizzes } from "@/services/api/temporary-quiz-data";
import { SurveyLoadStatus } from "@/types/survey";

import { getTemporaryQuizSurvey } from "./getTemporaryQuizSurvey";

vi.mock("@/services/api/temporary-quiz-data", async (importOriginal) => {
  const original = await importOriginal<object>();

  return {
    ...original,
    loadTemporaryMockedQuizzes: vi.fn(
      (original as { loadTemporaryMockedQuizzes: () => unknown })
        .loadTemporaryMockedQuizzes,
    ),
  };
});

describe("getTemporaryQuizSurvey()", () => {
  afterEach(() => {
    vi.mocked(loadTemporaryMockedQuizzes).mockClear();
  });

  describe("given a quiz the app holds temporary data for", () => {
    it("reads it as the API would send it, with its result modules", async () => {
      const result = await getTemporaryQuizSurvey("Kraje-Starozytne", "pl");

      expect(result.status).toBe(SurveyLoadStatus.Ready);
      expect(result).toMatchObject({
        survey: {
          questions: expect.arrayContaining([expect.anything()]),
          resultModules: expect.arrayContaining([expect.anything()]),
        },
      });
    });
  });

  describe("given a quiz without temporary data", () => {
    it("is not found", async () => {
      expect(await getTemporaryQuizSurvey("jak-oszczedzac-wode", "pl")).toEqual(
        {
          status: SurveyLoadStatus.NotFound,
        },
      );
    });
  });

  describe("given data that cannot be read", () => {
    it("failed to load", async () => {
      vi.mocked(loadTemporaryMockedQuizzes).mockResolvedValueOnce({
        broken: { legacySurveyId: "x", load: async () => ({}) },
      });

      expect(await getTemporaryQuizSurvey("broken", "pl")).toEqual({
        status: SurveyLoadStatus.Failed,
      });
    });
  });
});
