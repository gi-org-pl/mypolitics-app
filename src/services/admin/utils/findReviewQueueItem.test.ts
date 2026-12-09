import type { AxiosAdapter, InternalAxiosRequestConfig } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { findReviewQueueItem } from "./findReviewQueueItem";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional quiz of the queue.
const item = (id: string, status: string) => ({
  id,
  title: `Quiz ${id}`,
  type: "COMMUNITY",
  status,
  isPublic: true,
  tags: [],
  ownerAccountId: null,
  previousVersionId: null,
  reviewNote: null,
  createdAt: "2026-12-01T10:00:00.000Z",
});

// The queue answers each status list and page with the quizzes given for
// them; a page not given is empty.
const queue = (pages: Record<string, unknown[]>, totalPages = 1) =>
  vi.fn<AxiosAdapter>((config: InternalAxiosRequestConfig) => {
    const { status, page } = config.params as { status: string; page: number };

    return createApiReply(200, {
      data: pages[`${status}|${page}`] ?? [],
      meta: { page, pageSize: 100, totalCount: 0, totalPages },
    })(config);
  });

const OTHERS =
  "PUBLISHED,DRAFT,BACK_FOR_FIXES,REJECTED,REMOVED,NEWER_VERSION_PUBLISHED";

describe("findReviewQueueItem()", () => {
  describe("given a quiz that waits for a review", () => {
    it("finds it among the waiting ones with one request", async () => {
      const adapter = queue({
        "READY_FOR_REVIEW|1": [item(SURVEY_ID, "READY_FOR_REVIEW")],
      });

      await expect(
        findReviewQueueItem(createAccountHttp(adapter), SURVEY_ID),
      ).resolves.toEqual({
        kind: "found",
        item: expect.objectContaining({
          id: SURVEY_ID,
          status: "READY_FOR_REVIEW",
        }),
      });
      expect(adapter).toHaveBeenCalledOnce();
      expect(adapter.mock.calls[0][0].params).toEqual({
        status: "READY_FOR_REVIEW",
        page: 1,
        pageSize: 100,
      });
    });
  });

  describe("given a quiz on the second page of the other statuses", () => {
    it("goes through the pages until it turns up", async () => {
      const adapter = queue(
        {
          "READY_FOR_REVIEW|1": [item("a", "READY_FOR_REVIEW")],
          [`${OTHERS}|1`]: [item("b", "PUBLISHED")],
          [`${OTHERS}|2`]: [item(SURVEY_ID, "REJECTED")],
        },
        2,
      );

      await expect(
        findReviewQueueItem(createAccountHttp(adapter), SURVEY_ID),
      ).resolves.toMatchObject({
        kind: "found",
        item: { id: SURVEY_ID, status: "REJECTED" },
      });
      expect(
        adapter.mock.calls.map(([config]) => [
          config.params.status,
          config.params.page,
        ]),
      ).toEqual([
        ["READY_FOR_REVIEW", 1],
        ["READY_FOR_REVIEW", 2],
        [OTHERS, 1],
        [OTHERS, 2],
      ]);
    });
  });

  describe("given a quiz no page has", () => {
    it("is missing", async () => {
      await expect(
        findReviewQueueItem(createAccountHttp(queue({}, 0)), SURVEY_ID),
      ).resolves.toEqual({ kind: "missing" });
    });
  });

  describe("given a refusal", () => {
    it("stops with the failure it means", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(403, {}));

      await expect(
        findReviewQueueItem(createAccountHttp(adapter), SURVEY_ID),
      ).resolves.toEqual({ kind: "forbidden" });
      expect(adapter).toHaveBeenCalledOnce();
    });
  });
});
