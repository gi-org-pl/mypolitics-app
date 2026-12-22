import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getLatestSurvey } from "./getLatestSurvey";
import { getQuiz } from "./getQuiz";
import { getSurvey } from "./getSurvey";

vi.mock("./getLatestSurvey");
vi.mock("./getSurvey");

const NOT_FOUND: SurveyLoadResult = { status: SurveyLoadStatus.NotFound };
const bySlug: SurveyLoadResult = {
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ id: "by-slug" }),
};
const byProject: SurveyLoadResult = {
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ id: "by-project" }),
};
const options = { timeoutMs: 5000 };

describe("getQuiz()", () => {
  beforeEach(() => {
    vi.mocked(getLatestSurvey).mockResolvedValue(byProject);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given an address the API finds a quiz by", () => {
    it.each(["mypolitics", "woda"])("is that quiz for %s", async (address) => {
      vi.mocked(getSurvey).mockResolvedValue(bySlug);

      await expect(getQuiz(address, "pl", options)).resolves.toBe(bySlug);
      expect(getSurvey).toHaveBeenCalledWith(address, "pl", options);
      expect(getLatestSurvey).not.toHaveBeenCalled();
    });
  });

  describe("given a slug the API does not have, of a quiz the app knows the project of", () => {
    it("is the latest quiz of that project", async () => {
      vi.mocked(getSurvey).mockResolvedValue(NOT_FOUND);

      await expect(getQuiz("MyPolitics", "pl", options)).resolves.toBe(
        byProject,
      );
      expect(getLatestSurvey).toHaveBeenCalledWith(
        QUIZ_PROJECT_IDS.mypolitics,
        "pl",
        options,
      );
    });
  });

  describe("given an address of a quiz that is not published", () => {
    const draft: SurveyLoadResult = {
      status: SurveyLoadStatus.Ready,
      survey: createSurvey({ id: "draft", status: "DRAFT" }),
    };

    it("is the latest quiz of the project the app knows by the slug", async () => {
      vi.mocked(getSurvey).mockResolvedValue(draft);

      await expect(getQuiz("mypolitics", "pl")).resolves.toBe(byProject);
    });

    it("is not found when the app knows no project by it", async () => {
      vi.mocked(getSurvey).mockResolvedValue(draft);

      await expect(getQuiz("woda", "pl")).resolves.toEqual(NOT_FOUND);
    });
  });

  describe("given any other address the API does not have", () => {
    it("is not found", async () => {
      vi.mocked(getSurvey).mockResolvedValue(NOT_FOUND);

      await expect(getQuiz("woda", "pl")).resolves.toBe(NOT_FOUND);
      expect(getLatestSurvey).not.toHaveBeenCalled();
    });
  });

  describe("given an API that does not answer", () => {
    it("failed, without a look at the project", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Failed,
      });

      await expect(getQuiz("mypolitics", "pl")).resolves.toEqual({
        status: SurveyLoadStatus.Failed,
      });
      expect(getLatestSurvey).not.toHaveBeenCalled();
    });
  });
});
