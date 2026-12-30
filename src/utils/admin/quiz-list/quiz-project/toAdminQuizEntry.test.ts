import { describe, expect, it } from "vitest";

import type { ReviewQueueItem } from "@/types/admin";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { toAdminQuizEntry } from "./toAdminQuizEntry";

const ITEM: ReviewQueueItem = {
  id: "s1",
  title: "Jak oszczędzać wodę w mieście?",
  status: "READY_FOR_REVIEW",
  type: "COMMUNITY",
  isPublic: true,
  tags: ["politics", "listing", "podatki"],
  slugs: ["woda"],
  ownerAccountId: "a1",
  createdAt: "2026-12-01T10:00:00.000Z",
};

describe("toAdminQuizEntry()", () => {
  describe("given a quiz of the queue", () => {
    it("tells its topics from its special tags and leaves out the others", () => {
      expect(toAdminQuizEntry(ITEM)).toEqual({
        id: "s1",
        title: ITEM.title,
        status: "READY_FOR_REVIEW",
        type: "COMMUNITY",
        isPublic: true,
        topics: ["politics"],
        specialTags: ["listing"],
        slugs: ["woda"],
        ownerAccountId: "a1",
        createdAt: ITEM.createdAt,
      });
    });

    it("carries the card when there is one", () => {
      const [card] = getPreparedQuizEntries();

      expect(toAdminQuizEntry(ITEM, card).card).toBe(card);
    });
  });
});
