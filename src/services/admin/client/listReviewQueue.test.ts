import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listReviewQueue } from "./listReviewQueue";

// A fictional quiz of the queue.
const ITEM = {
  id: "1d4c6b8a-0001-4e2f-9a3b-5c7d9e1f2a3b",
  title: "Jak oszczędzać wodę w mieście?",
  type: "COMMUNITY",
  status: "READY_FOR_REVIEW",
  isPublic: true,
  tags: [],
  ownerAccountId: null,
  previousVersionId: null,
  reviewNote: null,
  createdAt: "2026-12-01T10:00:00.000Z",
};

const META = { page: 1, pageSize: 100, totalCount: 1, totalPages: 1 };

describe("listReviewQueue()", () => {
  describe("given a full query", () => {
    it("sends the lists joined by commas, with the cookie, and reads the page", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { data: [ITEM], meta: META }),
      );

      const outcome = await listReviewQueue(answering(adapter), {
        statuses: ["DRAFT", "BACK_FOR_FIXES"],
        type: "COMMUNITY",
        tags: ["ekologia", "miasto"],
        search: " Społecznościowa ",
        language: "pl",
        page: 1,
        pageSize: 100,
      });

      expect(outcome).toEqual({
        kind: "listed",
        page: expect.objectContaining({
          items: [expect.objectContaining({ id: ITEM.id })],
          totalCount: 1,
        }),
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe("/v1/survey/review-queue");
      expect(config.params).toEqual({
        status: "DRAFT,BACK_FOR_FIXES",
        type: "COMMUNITY",
        tags: "ekologia,miasto",
        search: "Społecznościowa",
        lang: "pl",
        page: 1,
        pageSize: 100,
      });
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an empty query", () => {
    it("sends nothing of it", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { data: [], meta: META }),
      );

      await listReviewQueue(answering(adapter), {
        statuses: [],
        tags: [],
        search: "  ",
      });

      expect(adapter.mock.calls[0][0].params).toEqual({});
    });
  });

  describe("given an answer that is not a page", () => {
    it("fails", async () => {
      await expect(
        listReviewQueue(answering(createApiReply(200, [ITEM])), {}),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a refusal", () => {
    it.each([
      [401, {}, "signed-out"],
      [403, {}, "forbidden"],
      [
        403,
        { context: { reason: "google_sign_in_required" } },
        "google-required",
      ],
    ])("is the failure it means (%i)", async (status, body, kind) => {
      await expect(
        listReviewQueue(answering(createApiReply(status, body)), {}),
      ).resolves.toEqual({ kind });
    });
  });
});
