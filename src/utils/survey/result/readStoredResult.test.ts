import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  RESULT_OVERDUE_MS,
  RESULT_READ_INTERVAL_MS,
  RESULT_WAIT_MS,
  RESULT_WAIT_TRIES,
} from "@/constants/survey";
import { getResult } from "@/services/api/client/getResult";
import {
  type ResultLoadResult,
  ResultLoadStatus,
  type StoredResultOptions,
} from "@/types/survey";
import { createResultLoad } from "@/utils/vitest/survey/createResultLoad";

import { readStoredResult } from "./readStoredResult";

vi.mock("@/services/api/client/getResult");

const RESULT_ID = "0b9f3c1e-5a7d-4e2b-9c41-7f6a2d8e1b35";
const NOW = Date.parse("2026-12-30T10:00:00.000Z");
const STORED = createResultLoad({
  id: RESULT_ID,
  createdAt: new Date(NOW).toISOString(),
});
const CALCULATED = createResultLoad({ id: RESULT_ID, isCalculated: true });
const FAILED: ResultLoadResult = { status: ResultLoadStatus.Failed };

const getResultMock = vi.mocked(getResult);

// What the wait ended with, or "going on" while it does.
const read = (options: Partial<StoredResultOptions> = {}) => {
  const outcome: { value: ResultLoadResult | undefined | "going on" } = {
    value: "going on",
  };

  readStoredResult(RESULT_ID, {
    signal: new AbortController().signal,
    ...options,
  }).then((value) => {
    outcome.value = value;
  });

  return outcome;
};

const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);

describe("readStoredResult()", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: NOW });
    getResultMock.mockResolvedValue(STORED);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.resetAllMocks();
  });

  describe("given a calculated result", () => {
    it("answers with it after one read", async () => {
      getResultMock.mockResolvedValue(CALCULATED);

      const outcome = read();

      await pass(0);

      expect(outcome.value).toBe(CALCULATED);
      expect(getResultMock).toHaveBeenCalledExactlyOnceWith(RESULT_ID, {
        signal: expect.any(AbortSignal),
      });
    });
  });

  describe("given a result just stored and not calculated yet", () => {
    it("reads again every second, and answers with the API's own once it is there", async () => {
      getResultMock
        .mockResolvedValueOnce(STORED)
        .mockResolvedValueOnce(STORED)
        .mockResolvedValueOnce(CALCULATED);

      const outcome = read();

      await pass(RESULT_READ_INTERVAL_MS * 2 - 1);

      expect(outcome.value).toBe("going on");

      await pass(1);

      expect(outcome.value).toBe(CALCULATED);
      expect(getResultMock).toHaveBeenCalledTimes(3);
    });

    it("answers with it as it is stored after the last try, and stops reading", async () => {
      const outcome = read();

      await pass(RESULT_OVERDUE_MS - 1);

      expect(outcome.value).toBe("going on");

      await pass(1);

      expect(outcome.value).toBe(STORED);
      expect(getResultMock).toHaveBeenCalledTimes(RESULT_WAIT_TRIES);
      expect(vi.getTimerCount()).toBe(0);
    });

    it("counts the tries when it does not say when it was stored", async () => {
      const undated = createResultLoad({ id: RESULT_ID });

      getResultMock.mockResolvedValue(undated);

      const outcome = read();

      await pass(RESULT_READ_INTERVAL_MS * (RESULT_WAIT_TRIES - 1));

      expect(outcome.value).toBe(undated);
      expect(getResultMock).toHaveBeenCalledTimes(RESULT_WAIT_TRIES);
    });

    it("does not let a read that fails end the wait, or lose the result", async () => {
      getResultMock.mockResolvedValue(FAILED).mockResolvedValueOnce(STORED);

      const outcome = read();

      await pass(RESULT_READ_INTERVAL_MS * (RESULT_WAIT_TRIES - 1));

      expect(outcome.value).toBe(STORED);
    });

    it("answers with it when a read hangs until the time is up", async () => {
      getResultMock
        .mockReturnValue(new Promise(() => undefined))
        .mockResolvedValueOnce(STORED);

      const outcome = read();

      await pass(RESULT_WAIT_MS);

      expect(outcome.value).toBe(STORED);
    });
  });

  describe("given a result stored long ago and never calculated", () => {
    it("answers with it after one read", async () => {
      const overdue = createResultLoad({
        id: RESULT_ID,
        createdAt: new Date(NOW - RESULT_OVERDUE_MS).toISOString(),
      });

      getResultMock.mockResolvedValue(overdue);

      const outcome = read();

      await pass(0);

      expect(outcome.value).toBe(overdue);
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a survey the result has to be of", () => {
    const SURVEY_ID = "survey";

    it("answers with a result of another survey after one read", async () => {
      const other = createResultLoad({
        ...STORED.result,
        surveyId: "other-survey",
      });

      getResultMock.mockResolvedValue(other);

      const outcome = read({ surveyId: SURVEY_ID });

      await pass(0);

      expect(outcome.value).toBe(other);
      expect(getResultMock).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["is of that survey", SURVEY_ID],
      ["names no survey", undefined],
    ])("waits for a result that %s", async (_, surveyId) => {
      getResultMock.mockResolvedValue(
        createResultLoad({ ...STORED.result, surveyId }),
      );

      const outcome = read({ surveyId: SURVEY_ID });

      await pass(RESULT_READ_INTERVAL_MS);

      expect(outcome.value).toBe("going on");
      expect(getResultMock).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a first read that finds no result, or fails", () => {
    it.each([[ResultLoadStatus.NotFound], [ResultLoadStatus.Failed]] as const)(
      "answers with that read at once: %s",
      async (status) => {
        getResultMock.mockResolvedValue({ status });

        const outcome = read();

        await pass(RESULT_WAIT_MS);

        expect(outcome.value).toEqual({ status });
        expect(getResultMock).toHaveBeenCalledTimes(1);
      },
    );

    it.each([[ResultLoadStatus.NotFound], [ResultLoadStatus.Failed]] as const)(
      "reads again when the result is known to be stored: %s",
      async (status) => {
        getResultMock
          .mockResolvedValueOnce({ status })
          .mockResolvedValueOnce(CALCULATED);

        const outcome = read({ isKnownStored: true });

        await pass(RESULT_READ_INTERVAL_MS);

        expect(outcome.value).toBe(CALCULATED);
      },
    );

    it("answers with nothing when a result known to be stored is not found in time", async () => {
      getResultMock.mockResolvedValue(FAILED);

      const outcome = read({ isKnownStored: true });

      await pass(RESULT_WAIT_MS - 1);

      expect(outcome.value).toBe("going on");

      await pass(1);

      expect(outcome.value).toBeUndefined();
    });
  });

  describe("when the wait is left", () => {
    it("answers with nothing, though a read found the result, and reads no more", async () => {
      const controller = new AbortController();
      const outcome = read({ signal: controller.signal });

      await pass(0);
      controller.abort();
      await pass(RESULT_WAIT_MS);

      expect(outcome.value).toBeUndefined();
      expect(getResultMock).toHaveBeenCalledTimes(1);
      expect(vi.getTimerCount()).toBe(0);
    });
  });
});
