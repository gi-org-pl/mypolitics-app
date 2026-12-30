import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { type SurveyReader, useSurvey } from "./useSurvey";

const ADDRESS = "woda";
const OTHER_LANGUAGE = "en";

const survey = createSurvey();
const reader = vi.fn<SurveyReader>();

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const renderSurvey = (address?: string) =>
  renderHook(({ id }) => useSurvey(id, reader), {
    wrapper,
    initialProps: { id: address },
  });

// A reading that the test ends by hand.
const holdReading = () => {
  let finish: (result: SurveyLoadResult) => void = () => undefined;

  reader.mockImplementationOnce(
    () =>
      new Promise<SurveyLoadResult>((resolve) => {
        finish = resolve;
      }),
  );

  return (result: SurveyLoadResult) => act(async () => finish(result));
};

describe("useSurvey()", () => {
  beforeEach(() => {
    reader.mockResolvedValue({
      status: SurveyLoadStatus.Ready,
      survey,
    });
  });

  afterEach(() => {
    cleanup();
    i18n.activate(DEFAULT_LANGUAGE);
    vi.resetAllMocks();
  });

  describe("given nothing to read by", () => {
    it("is not-found and reads nothing", () => {
      const { result } = renderSurvey();

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
      expect(reader).not.toHaveBeenCalled();
    });
  });

  describe("given an address", () => {
    it("is loading, then ready with the quiz", async () => {
      const { result } = renderSurvey(ADDRESS);

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.Ready,
          survey,
        }),
      );
    });

    it("asks for the quiz in the language of the app", async () => {
      const { result } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );

      expect(reader).toHaveBeenCalledTimes(1);
      expect(reader).toHaveBeenCalledWith(ADDRESS, DEFAULT_LANGUAGE, {
        signal: expect.any(AbortSignal),
      });
    });

    it("is not-found when the quiz does not exist", async () => {
      reader.mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      const { result } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        }),
      );
    });

    it("is failed when the quiz cannot be read", async () => {
      reader.mockResolvedValue({
        status: SurveyLoadStatus.Failed,
      });

      const { result } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.Failed,
        }),
      );
    });

    it("does not read the quiz again while it is ready", async () => {
      const { result, rerender } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );

      rerender({ id: ADDRESS });
      rerender({ id: ADDRESS });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.Ready,
        survey,
      });
      expect(reader).toHaveBeenCalledTimes(1);
    });
  });

  describe("when retry is called", () => {
    it("is loading again and reads the quiz again", async () => {
      reader.mockResolvedValueOnce({
        status: SurveyLoadStatus.Failed,
      });

      const { result } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Failed),
      );

      const finish = holdReading();

      act(() => result.current.retry());

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });
      expect(reader).toHaveBeenCalledTimes(2);

      await finish({ status: SurveyLoadStatus.Ready, survey });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.Ready,
        survey,
      });
    });

    it("keeps the same function between renders", async () => {
      const { result, rerender } = renderSurvey(ADDRESS);
      const { retry } = result.current;

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      rerender({ id: ADDRESS });

      expect(result.current.retry).toBe(retry);
    });
  });

  describe("when the language of the app changes", () => {
    it("reads the quiz again, and is loading until it arrives", async () => {
      const { result } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );

      const translatedSurvey = createSurvey({ name: "Test quiz" });
      const finish = holdReading();

      act(() => i18n.activate(OTHER_LANGUAGE));

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });
      expect(reader).toHaveBeenLastCalledWith(ADDRESS, OTHER_LANGUAGE, {
        signal: expect.any(AbortSignal),
      });

      await finish({
        status: SurveyLoadStatus.Ready,
        survey: translatedSurvey,
      });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.Ready,
        survey: translatedSurvey,
      });
    });
  });

  describe("when the identifier changes", () => {
    it("reads the other quiz, and is loading until it arrives", async () => {
      const { result, rerender } = renderSurvey(ADDRESS);

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );

      const finish = holdReading();

      rerender({ id: "other" });

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });

      await finish({ status: SurveyLoadStatus.NotFound });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
    });
  });

  describe("when unmounted while the quiz is on its way", () => {
    it("cancels the request and ignores its result", async () => {
      const finish = holdReading();
      const { result, unmount } = renderSurvey(ADDRESS);
      const signal = reader.mock.calls[0][2]?.signal;

      expect(signal?.aborted).toBe(false);

      unmount();

      expect(signal?.aborted).toBe(true);

      await finish({ status: SurveyLoadStatus.Ready, survey });

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });
    });
  });

  describe("when a reading is replaced before it arrives", () => {
    it("ignores the result of the reading that was left", async () => {
      const finishFirst = holdReading();
      const { result } = renderSurvey(ADDRESS);
      const finishSecond = holdReading();

      act(() => result.current.retry());

      await finishFirst({ status: SurveyLoadStatus.Failed });

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });

      await finishSecond({ status: SurveyLoadStatus.Ready, survey });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.Ready,
        survey,
      });
    });
  });
});
