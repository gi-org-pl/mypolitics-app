import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getProject } from "@/services/api/client/getProject";
import { getSurvey } from "@/services/api/client/getSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useQuizLanding } from "./useQuizLanding";

vi.mock("@/services/api/client/getLatestSurvey");
vi.mock("@/services/api/client/getProject");
vi.mock("@/services/api/client/getSurvey");

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const migrated = createSurvey({
  resultModules: [createResultModule("header", "header")],
});

describe("useQuizLanding()", () => {
  // The API has no quiz by any slug until a test says otherwise.
  beforeEach(() => {
    vi.mocked(getSurvey).mockResolvedValue({
      status: SurveyLoadStatus.NotFound,
    });
    vi.mocked(getProject).mockResolvedValue({
      status: SurveyLoadStatus.Failed,
    });
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a quiz of myPolitics the API has at the slug", () => {
    it.each(["wyborczy-2023", "qt-2025"])(
      "reads it from there with its solves, and starts it: %s",
      async (slug) => {
        vi.mocked(getSurvey).mockResolvedValue({
          status: SurveyLoadStatus.Ready,
          survey: {
            ...migrated,
            projectId: "project-of-the-api",
            slugs: [slug],
            status: "PUBLISHED",
          },
        });
        vi.mocked(getProject).mockResolvedValue({
          status: SurveyLoadStatus.Ready,
          project: { id: "project", totalSolvedSurveys: 12_345 },
        });

        const { result } = renderHook(() => useQuizLanding(slug), { wrapper });

        await waitFor(() =>
          expect(result.current.load).toMatchObject({
            status: SurveyLoadStatus.Ready,
            survey: { name: migrated.name, totalSolvedSurveys: 12_345 },
          }),
        );
        expect(getLatestSurvey).not.toHaveBeenCalled();
        expect(result.current.address).toBe(slug);
        expect(result.current.start).toEqual({
          slug,
          projectId: "project-of-the-api",
        });
      },
    );
  });

  describe("given a quiz of myPolitics without an address of its own", () => {
    it("starts at the address it was opened at", async () => {
      const id = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...migrated, id },
      });

      const { result } = renderHook(() => useQuizLanding(id), { wrapper });

      await waitFor(() => expect(result.current.start).toEqual({ slug: id }));
      expect(result.current.address).toBeUndefined();
    });
  });

  describe("given an API that does not answer", () => {
    it("failed", async () => {
      vi.mocked(getSurvey).mockResolvedValue({
        status: SurveyLoadStatus.Failed,
      });

      const { result } = renderHook(() => useQuizLanding("wyborczy-2023"), {
        wrapper,
      });

      await waitFor(() =>
        expect(result.current.load).toEqual({
          status: SurveyLoadStatus.Failed,
        }),
      );
    });
  });

  describe("given a migrated quiz the API finds by its project alone", () => {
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
        slug: "qt-2025",
      });
    });
  });

  describe("given a quiz of the API that is not migrated", () => {
    it("still shows it, without a start", async () => {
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
      expect(result.current.start).toBeUndefined();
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

    const renderCommunity = (address: string) =>
      renderHook(() => useQuizLanding(address), { wrapper });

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
