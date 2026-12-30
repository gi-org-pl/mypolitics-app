import type { AxiosInstance } from "axios";
import { describe, expect, it, vi } from "vitest";

import { listAdminQuizCards } from "@/services/admin/client/listAdminQuizCards";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { ReviewQueueItem, ReviewQueueOutcome } from "@/types/admin";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { readAdminQuizProjects } from "./readAdminQuizProjects";

vi.mock("@/services/admin/client/listAdminQuizCards");
vi.mock("@/services/admin/client/listReviewQueue");

const http = {} as AxiosInstance;

const itemOf = (id: string, change?: Partial<ReviewQueueItem>) => ({
  id,
  title: id,
  status: "PUBLISHED" as const,
  isPublic: true,
  tags: [],
  slugs: [],
  createdAt: "2026-12-01T10:00:00.000Z",
  ...change,
});

const listed = (
  page: number,
  items: ReviewQueueItem[],
): ReviewQueueOutcome => ({
  kind: "listed",
  page: { items, page, pageSize: 100, totalCount: 3, totalPages: 2 },
});

describe("readAdminQuizProjects()", () => {
  describe("given a queue of several pages", () => {
    it("reads each in every status and groups the versions across them", async () => {
      vi.mocked(listAdminQuizCards).mockResolvedValue(
        new Map([["b", { ...getPreparedQuizEntries()[0], projectId: "p" }]]),
      );
      vi.mocked(listReviewQueue).mockImplementation(async (_, { page = 1 }) =>
        page === 1
          ? listed(1, [itemOf("a"), itemOf("b")])
          : listed(2, [itemOf("c", { previousVersionId: "b" })]),
      );

      const outcome = await readAdminQuizProjects(http, "en");

      expect(outcome).toMatchObject({
        kind: "listed",
        hasCards: true,
        projects: [
          { key: "a" },
          { key: "p", versions: [{ id: "b" }, { id: "c" }] },
        ],
      });
      expect(listReviewQueue).toHaveBeenCalledTimes(2);
      expect(vi.mocked(listReviewQueue).mock.calls[1][1]).toMatchObject({
        language: "en",
        page: 2,
        pageSize: 100,
      });
      expect(vi.mocked(listReviewQueue).mock.calls[0][1].statuses).toHaveLength(
        7,
      );
    });
  });

  describe("given a refusal, or a page that could not be read", () => {
    it.each([
      [{ kind: "forbidden" }, listed(2, [])],
      [listed(1, [itemOf("a")]), { kind: "failed" }],
    ] as [ReviewQueueOutcome, ReviewQueueOutcome][])(
      "is that failure",
      async (first, second) => {
        vi.mocked(listAdminQuizCards).mockResolvedValue(new Map());
        vi.mocked(listReviewQueue).mockImplementation(async (_, { page }) =>
          page === 1 ? first : second,
        );

        expect(await readAdminQuizProjects(http, "pl")).toEqual(
          first.kind === "listed" ? second : first,
        );
      },
    );
  });

  describe("given no cards", () => {
    it("lists the quizzes and says so", async () => {
      vi.mocked(listAdminQuizCards).mockResolvedValue(new Map());
      vi.mocked(listReviewQueue).mockResolvedValue({
        kind: "listed",
        page: {
          items: [itemOf("a")],
          page: 1,
          pageSize: 100,
          totalCount: 1,
          totalPages: 1,
        },
      });

      expect(await readAdminQuizProjects(http, "pl")).toMatchObject({
        projects: [{ key: "a" }],
        hasCards: false,
      });
    });
  });
});
