import { afterEach, describe, expect, it, vi } from "vitest";

import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getQuiz } from "./getQuiz";
import { getSurvey } from "./getSurvey";

vi.mock("./getSurvey");

const NOT_FOUND: SurveyLoadResult = { status: SurveyLoadStatus.NotFound };
const FAILED: SurveyLoadResult = { status: SurveyLoadStatus.Failed };
const bySlug: SurveyLoadResult = {
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ id: "by-slug" }),
};
const draft: SurveyLoadResult = {
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ id: "draft", status: "DRAFT" }),
};
const options = { timeoutMs: 5000 };

describe("getQuiz()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given an address the API finds a quiz by", () => {
    it.each(["woda", "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b"])(
      "is that quiz for %s",
      async (address) => {
        vi.mocked(getSurvey).mockResolvedValue(bySlug);

        await expect(getQuiz(address, "pl", options)).resolves.toBe(bySlug);
        expect(getSurvey).toHaveBeenCalledExactlyOnceWith(
          address,
          "pl",
          options,
        );
      },
    );
  });

  describe("given an address with no published quiz in the API", () => {
    it.each([
      ["no quiz", NOT_FOUND],
      ["a quiz that is not published", draft],
    ])("is not found, whatever the address (%s)", async (_, result) => {
      vi.mocked(getSurvey).mockResolvedValue(result);

      await expect(getQuiz("woda", "pl")).resolves.toEqual(NOT_FOUND);
      await expect(getQuiz("qt-2025", "pl")).resolves.toEqual(NOT_FOUND);
    });
  });

  describe("given an API that does not answer", () => {
    it("failed", async () => {
      vi.mocked(getSurvey).mockResolvedValue(FAILED);

      await expect(getQuiz("qt-2025", "pl")).resolves.toEqual(FAILED);
    });
  });
});
