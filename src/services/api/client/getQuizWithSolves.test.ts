import { afterEach, describe, expect, it, vi } from "vitest";

import { QUIZ_EXTRAS_TIMEOUT_MS } from "@/constants/api";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getProject } from "./getProject";
import { getQuiz } from "./getQuiz";
import { getQuizWithSolves } from "./getQuizWithSolves";

vi.mock("./getProject");
vi.mock("./getQuiz");

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
const survey = createSurvey({ projectId: PROJECT_ID });
const options = { signal: new AbortController().signal };

const read = (result: SurveyLoadResult) => {
  vi.mocked(getQuiz).mockResolvedValue(result);

  return getQuizWithSolves("woda", "pl", options);
};

describe("getQuizWithSolves()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a quiz read by its slug", () => {
    it("adds the number of times its project was solved", async () => {
      vi.mocked(getProject).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        project: { id: PROJECT_ID, totalSolvedSurveys: 75_000 },
      });

      await expect(
        read({ status: SurveyLoadStatus.Ready, survey }),
      ).resolves.toEqual({
        status: SurveyLoadStatus.Ready,
        survey: { ...survey, totalSolvedSurveys: 75_000 },
      });
      expect(getQuiz).toHaveBeenCalledWith("woda", "pl", options);
      expect(getProject).toHaveBeenCalledWith(PROJECT_ID, {
        ...options,
        timeoutMs: QUIZ_EXTRAS_TIMEOUT_MS,
      });
    });

    it("is the quiz without the number when the project cannot be read in time", async () => {
      vi.mocked(getProject).mockResolvedValue({
        status: SurveyLoadStatus.Failed,
      });

      await expect(
        read({ status: SurveyLoadStatus.Ready, survey }),
      ).resolves.toEqual({ status: SurveyLoadStatus.Ready, survey });
    });
  });

  describe("given nothing to ask the number of", () => {
    it.each<[string, SurveyLoadResult]>([
      ["no quiz", { status: SurveyLoadStatus.NotFound }],
      [
        "a quiz that has the number",
        {
          status: SurveyLoadStatus.Ready,
          survey: { ...survey, totalSolvedSurveys: 5 },
        },
      ],
      [
        "a quiz without a project",
        {
          status: SurveyLoadStatus.Ready,
          survey: { ...survey, projectId: undefined },
        },
      ],
    ])("passes on %s as it is", async (_, result) => {
      await expect(read(result)).resolves.toBe(result);
      expect(getProject).not.toHaveBeenCalled();
    });
  });
});
