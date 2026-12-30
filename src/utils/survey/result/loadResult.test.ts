import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getResult } from "@/services/api/client/getResult";
import { ResultLoadStatus } from "@/types/survey";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";

import { loadResult } from "./loadResult";

vi.mock("@/services/api/client/getResult");

const STORED = {
  surveyId: moduleQuiz.id,
  createdAt: "2025-01-01T21:36:58Z",
  answers: moduleQuizResult.answers,
};

const getResultMock = vi.mocked(getResult);

const load = (signal = new AbortController().signal) =>
  loadResult("result", moduleQuiz, { signal });

describe("loadResult()", () => {
  beforeEach(() => {
    getResultMock.mockResolvedValue(createResultLoad(STORED));
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a result the API calculated", () => {
    it("answers with the numbers of the API", async () => {
      const calculated = createResultLoad({
        ...STORED,
        isCalculated: true,
        scores: { left: { points: 1, maximum: 7 } },
      });

      getResultMock.mockResolvedValue(calculated);

      expect(await load()).toEqual(calculated);
    });
  });

  describe("given a result the API stored and did not calculate", () => {
    it("answers with the scores of its answers", async () => {
      expect(await load()).toMatchObject({
        status: ResultLoadStatus.Ready,
        result: {
          isCalculated: true,
          scores: { left: moduleQuizResult.scores.left },
        },
      });
    });
  });

  describe("given a result of another quiz, just stored", () => {
    it("answers with it as it is stored after one read", async () => {
      const other = createResultLoad({
        ...STORED,
        surveyId: "other",
        createdAt: new Date().toISOString(),
      });

      getResultMock.mockResolvedValue(other);

      expect(await load()).toEqual(other);
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a result that cannot be read", () => {
    it.each([[ResultLoadStatus.NotFound], [ResultLoadStatus.Failed]] as const)(
      "answers with that read: %s",
      async (status) => {
        getResultMock.mockResolvedValue({ status });

        expect(await load()).toEqual({ status });
      },
    );

    it("counts a wait that was left as a failed read", async () => {
      expect(await load(AbortSignal.abort())).toEqual({
        status: ResultLoadStatus.Failed,
      });
    });
  });
});
