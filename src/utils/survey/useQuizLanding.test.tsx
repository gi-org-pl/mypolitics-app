import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getSurvey } from "@/services/api/client/getSurvey";
import { getTemporaryQuizSurvey } from "@/services/api/client/getTemporaryQuizSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useQuizLanding } from "./useQuizLanding";

vi.mock("@/services/api/client/getLatestSurvey");
vi.mock("@/services/api/client/getSurvey");
vi.mock("@/services/api/client/getTemporaryQuizSurvey");

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const migrated = createSurvey({
  resultModules: [createResultModule("header", "header")],
});

describe("useQuizLanding()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a migrated quiz of the API", () => {
    it("reads it from the API and starts it in this app", async () => {
      vi.mocked(getLatestSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: migrated,
      });

      const { result } = renderHook(() => useQuizLanding("qt-2025"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(result.current.start).toEqual({
        type: "survey",
        slug: "qt-2025",
      });
      expect(getTemporaryQuizSurvey).not.toHaveBeenCalled();
    });
  });

  describe("given a quiz of the API that is not migrated", () => {
    it("still shows it, and starts it in the legacy app", async () => {
      vi.mocked(getLatestSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ resultModules: [] }),
      });

      const { result } = renderHook(() => useQuizLanding("prezydencki2025"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(result.current.start).toEqual({
        type: "legacy",
        url: "https://mypolitics.pl/quizzes/prezydencki2025",
      });
    });
  });

  describe("given a quiz of the temporary data", () => {
    it("reads it from there and starts it in the legacy app", async () => {
      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: migrated,
      });

      const { result } = renderHook(() => useQuizLanding("wyborczy-2023"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(getTemporaryQuizSurvey).toHaveBeenCalledWith(
        "wyborczy-2023",
        "pl",
      );
      expect(result.current.start).toEqual({
        type: "legacy",
        url: "https://mypolitics.pl/quizzes/wyborczy2023",
      });
    });
  });

  describe("given a quiz of the home page without any data", () => {
    it("shows its name alone and starts it in the legacy app", async () => {
      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      const { result } = renderHook(() => useQuizLanding("filozoficzny"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(result.current.load).toMatchObject({
        survey: { name: "Filozoficzny", questions: [] },
      });
      expect(result.current.start?.type).toBe("legacy");
    });
  });

  describe("given a quiz of the community", () => {
    const community = createSurvey({
      id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
      projectId: "project-of-the-api",
      isOfficial: false,
      slugs: ["woda", "stary-adres"],
      resultModules: [createResultModule("header", "header")],
    });

    const renderCommunity = (address: string) => {
      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      return renderHook(() => useQuizLanding(address), { wrapper });
    };

    it("reads it from the API by the address and starts it in this app at its main slug", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: community,
      });

      const { result } = renderCommunity("stary-adres");

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(getSurvey).toHaveBeenCalledWith("stary-adres", "pl", {
        signal: expect.any(AbortSignal),
      });
      expect(getLatestSurvey).not.toHaveBeenCalled();
      expect(result.current.address).toBe("woda");
      expect(result.current.start).toEqual({
        type: "survey",
        slug: "woda",
        projectId: "project-of-the-api",
      });
    });

    it("is found at its identifier while it has no slug", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...community, slugs: undefined },
      });

      const { result } = renderCommunity(community.id);

      await waitFor(() => expect(result.current.address).toBe(community.id));
      expect(result.current.start).toEqual({
        type: "survey",
        slug: community.id,
        projectId: "project-of-the-api",
      });
    });

    it("is not found when it is not published", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...community, status: "DRAFT" },
      });

      const { result } = renderCommunity(community.id);

      await waitFor(() => expect(getSurvey).toHaveBeenCalled());
      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        }),
      );
      expect(result.current.address).toBeUndefined();
      expect(result.current.start).toBeUndefined();
    });

    it("has no start when it is not migrated", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...community, resultModules: [] },
      });

      const { result } = renderCommunity("woda");

      await waitFor(() =>
        expect(result.current.load.status).toBe(SurveyLoadStatus.Ready),
      );
      expect(result.current.start).toBeUndefined();
    });
  });

  describe("given an address that can name no quiz", () => {
    it("asks the API nothing, and is not found", async () => {
      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      const { result } = renderHook(() => useQuizLanding("review-queue"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        }),
      );
      expect(getSurvey).not.toHaveBeenCalled();
    });
  });

  describe("given a slug of no quiz", () => {
    it("asks the API for it, and is not found", async () => {
      vi.mocked(getTemporaryQuizSurvey).mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.NotFound,
      });

      const { result } = renderHook(
        () => useQuizLanding("nie-ma-takiego-quizu"),
        {
          wrapper,
        },
      );

      await waitFor(() =>
        expect(getSurvey).toHaveBeenCalledWith(
          "nie-ma-takiego-quizu",
          "pl",
          expect.anything(),
        ),
      );
      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.NotFound,
        }),
      );
      expect(result.current.start).toBeUndefined();
    });
  });
});
