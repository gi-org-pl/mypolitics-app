import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getTemporaryQuizSurvey } from "@/services/api/client/getTemporaryQuizSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useTemporarySurvey } from "./useTemporarySurvey";

vi.mock("@/services/api/client/getTemporaryQuizSurvey");

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useTemporarySurvey()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given no slug", () => {
    it("is not found and reads nothing", () => {
      const { result } = renderHook(() => useTemporarySurvey(), { wrapper });

      expect(result.current.load).toEqual({
        status: SurveyLoadStatus.NotFound,
      });
      expect(getTemporaryQuizSurvey).not.toHaveBeenCalled();
    });
  });

  describe("given a slug", () => {
    it("loads, then holds what was read, and reads again on retry", async () => {
      const survey = createSurvey();

      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const { result } = renderHook(
        () => useTemporarySurvey("kraje-starozytne"),
        {
          wrapper,
        },
      );

      expect(result.current.load).toEqual({ status: SurveyLoadStatus.Loading });
      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.Ready,
          survey,
        }),
      );
      expect(getTemporaryQuizSurvey).toHaveBeenCalledWith(
        "kraje-starozytne",
        "pl",
      );

      act(() => result.current.retry());

      await waitFor(() =>
        expect(getTemporaryQuizSurvey).toHaveBeenCalledTimes(2),
      );
    });
  });
});
