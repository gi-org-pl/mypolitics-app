import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getSurvey } from "@/services/api/client/getSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useQuizSurvey } from "./useQuizSurvey";

vi.mock("@/services/api/client/getLatestSurvey");
vi.mock("@/services/api/client/getSurvey");

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const survey = createSurvey();

describe("useQuizSurvey()", () => {
  beforeEach(() => {
    vi.mocked(getSurvey).mockResolvedValue({
      status: SurveyLoadStatus.NotFound,
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a slug the API does not have, of a quiz with a project in the app", () => {
    it("reads the latest survey of the project", async () => {
      vi.mocked(getLatestSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      const { result } = renderHook(() => useQuizSurvey("mypolitics"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.Ready,
          survey,
        }),
      );
      expect(getLatestSurvey).toHaveBeenCalledWith(
        QUIZ_PROJECT_IDS.mypolitics,
        "pl",
        expect.anything(),
      );
    });
  });

  describe("given an address the API finds a quiz by", () => {
    it.each(["woda", "mypolitics", "wyborczy-2023"])(
      "reads that quiz by %s",
      async (address) => {
        vi.mocked(getSurvey).mockResolvedValue({
          status: SurveyLoadStatus.Ready,
          survey,
        });

        const { result } = renderHook(() => useQuizSurvey(address), {
          wrapper,
        });

        await waitFor(() =>
          expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
        );
        expect(getSurvey).toHaveBeenCalledWith(
          address,
          "pl",
          expect.anything(),
        );
        expect(getLatestSurvey).not.toHaveBeenCalled();
      },
    );
  });

  describe("given a quiz of the community that is not published", () => {
    it("is not found", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ isOfficial: false, status: "DRAFT" }),
      });

      const { result } = renderHook(() => useQuizSurvey("woda"), {
        wrapper,
      });

      await waitFor(() => expect(getSurvey).toHaveBeenCalled());
      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        }),
      );
    });
  });

  describe("given an address that can name no quiz", () => {
    it.each(["all", "review-queue", ".."])(
      "asks nothing for %s, and is not found",
      (address) => {
        const { result } = renderHook(() => useQuizSurvey(address), {
          wrapper,
        });

        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        });
        expect(getSurvey).not.toHaveBeenCalled();
      },
    );
  });

  describe("given no slug", () => {
    it("is not found", () => {
      const { result } = renderHook(() => useQuizSurvey(), { wrapper });

      expect(result.current.load.status).toBe(SurveyLoadStatus.NotFound);
    });
  });
});
