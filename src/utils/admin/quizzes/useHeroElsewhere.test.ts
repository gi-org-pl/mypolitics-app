import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { AdminSurvey, ReviewQueueItem } from "@/types/admin";

import { useHeroElsewhere } from "./useHeroElsewhere";

vi.mock("@/services/admin/client/listReviewQueue");

// Fictional published quizzes.
const HERO: ReviewQueueItem = {
  id: "quiz-identity",
  title: "Quiz Tożsamościowy",
  status: "PUBLISHED",
  isPublic: true,
  tags: ["politics", "hero"],
  slugs: [],
  createdAt: "2026-12-01T10:00:00Z",
};
const THIS: ReviewQueueItem = { ...HERO, id: "quiz-water", title: "Woda" };

type Load = (language: string, signal: AbortSignal) => Promise<AdminSurvey[]>;

describe("useHeroElsewhere()", () => {
  describe("given no loader", () => {
    it("asks the queue for the published quizzes tagged hero, other than this one", async () => {
      vi.mocked(listReviewQueue).mockResolvedValue({
        kind: "listed",
        page: {
          items: [HERO, THIS],
          page: 1,
          pageSize: 10,
          totalCount: 2,
          totalPages: 1,
        },
      });
      const { result } = renderHook(() => useHeroElsewhere("quiz-water", "pl"));

      await waitFor(() =>
        expect(result.current).toEqual([
          {
            id: "quiz-identity",
            title: "Quiz Tożsamościowy",
            status: "PUBLISHED",
          },
        ]),
      );
      expect(listReviewQueue).toHaveBeenCalledWith(
        expect.anything(),
        {
          statuses: ["PUBLISHED"],
          tags: ["hero"],
          language: "pl",
          pageSize: 10,
        },
        expect.any(AbortSignal),
      );
    });

    it("has none when the queue refuses", async () => {
      vi.mocked(listReviewQueue)
        .mockClear()
        .mockResolvedValue({ kind: "forbidden" });
      const { result } = renderHook(() => useHeroElsewhere("quiz-water", "pl"));

      await waitFor(() => expect(listReviewQueue).toHaveBeenCalledOnce());
      await act(async () => {});
      expect(result.current).toEqual([]);
    });
  });

  describe("given a loader that throws", () => {
    it("has none", async () => {
      const load = vi.fn<Load>().mockRejectedValue(new Error("network"));
      const { result } = renderHook(() =>
        useHeroElsewhere("quiz-water", "pl", load),
      );

      await waitFor(() => expect(load).toHaveBeenCalledOnce());
      await act(async () => {});
      expect(result.current).toEqual([]);
    });
  });

  describe("given another quiz opened", () => {
    it("reads them again and shows none of the last reading meanwhile", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce([
          {
            id: "quiz-identity",
            title: "Quiz Tożsamościowy",
            status: "PUBLISHED",
          },
        ])
        .mockReturnValueOnce(new Promise(() => {}));
      const { result, rerender } = renderHook(
        ({ surveyId }) => useHeroElsewhere(surveyId, "pl", load),
        { initialProps: { surveyId: "quiz-water" } },
      );

      await waitFor(() => expect(result.current).toHaveLength(1));

      rerender({ surveyId: "quiz-identity" });

      expect(load).toHaveBeenCalledTimes(2);
      expect(result.current).toEqual([]);
    });
  });

  describe("given another language", () => {
    it("reads the titles again in it", async () => {
      const load = vi.fn<Load>().mockResolvedValue([]);
      const { rerender } = renderHook(
        ({ language }) => useHeroElsewhere("quiz-water", language, load),
        { initialProps: { language: "pl" } },
      );

      rerender({ language: "en" });

      await waitFor(() => expect(load).toHaveBeenCalledTimes(2));
      expect(load).toHaveBeenLastCalledWith("en", expect.any(AbortSignal));
    });
  });
});
