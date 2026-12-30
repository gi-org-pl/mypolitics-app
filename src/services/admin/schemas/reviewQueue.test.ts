import { describe, expect, it } from "vitest";

import { reviewQueuePageSchema } from "./reviewQueue";

// A fictional quiz of the queue, as the API sends it.
const ITEM = {
  id: "1d4c6b8a-0001-4e2f-9a3b-5c7d9e1f2a3b",
  title: "Jak oszczędzać wodę w mieście?",
  type: "COMMUNITY",
  status: "READY_FOR_REVIEW",
  isPublic: true,
  tags: ["ekologia"],
  slugs: ["woda", "deszczowka"],
  ownerAccountId: "a1b2c3d4-0001-4000-8000-000000000001",
  previousVersionId: null,
  reviewNote: null,
  createdAt: "2026-12-01T10:00:00.000Z",
};

const META = { page: 2, pageSize: 100, totalCount: 101, totalPages: 2 };

describe("reviewQueuePageSchema", () => {
  describe("given a page of the API", () => {
    it("keeps the quizzes and where the page is, with none for null", () => {
      expect(reviewQueuePageSchema.parse({ data: [ITEM], meta: META })).toEqual(
        {
          items: [
            {
              id: ITEM.id,
              title: ITEM.title,
              type: "COMMUNITY",
              status: "READY_FOR_REVIEW",
              isPublic: true,
              tags: ["ekologia"],
              slugs: ["woda", "deszczowka"],
              ownerAccountId: ITEM.ownerAccountId,
              previousVersionId: undefined,
              reviewNote: undefined,
              createdAt: ITEM.createdAt,
            },
          ],
          ...META,
        },
      );
    });

    it("keeps a note and a previous version, trimmed", () => {
      const [item] = reviewQueuePageSchema.parse({
        data: [
          {
            ...ITEM,
            status: "BACK_FOR_FIXES",
            previousVersionId: "1d4c6b8a-0009-4e2f-9a3b-5c7d9e1f2a3b",
            reviewNote: "  Popraw pytanie 3.  ",
          },
        ],
        meta: META,
      }).items;

      expect(item).toMatchObject({
        status: "BACK_FOR_FIXES",
        previousVersionId: "1d4c6b8a-0009-4e2f-9a3b-5c7d9e1f2a3b",
        reviewNote: "Popraw pytanie 3.",
      });
    });
  });

  describe("given a quiz without slugs, or an API that does not send them", () => {
    it.each([[[]], [undefined]])("has no slugs for %j", (slugs) => {
      const [item] = reviewQueuePageSchema.parse({
        data: [{ ...ITEM, slugs }],
        meta: META,
      }).items;

      expect(item.slugs).toEqual([]);
    });
  });

  describe("given parts the app does not know", () => {
    it("reads an unknown type as none and keeps only the tags that are texts", () => {
      const [item] = reviewQueuePageSchema.parse({
        data: [{ ...ITEM, type: "PARTNER", tags: ["a", 1, null] }],
        meta: META,
      }).items;

      expect(item.type).toBeUndefined();
      expect(item.tags).toEqual(["a"]);
    });

    it("reads tags that are not a list as none", () => {
      const [item] = reviewQueuePageSchema.parse({
        data: [{ ...ITEM, tags: "a" }],
        meta: META,
      }).items;

      expect(item.tags).toEqual([]);
    });
  });

  describe("given a quiz the app cannot read", () => {
    it.each([
      ["an unknown status", { ...ITEM, status: "ARCHIVED" }],
      ["no status", { ...ITEM, status: undefined }],
      ["no id", { ...ITEM, id: "" }],
      ["no visibility", { ...ITEM, isPublic: undefined }],
      ["not an object", "a"],
    ])("drops the quiz with %s and keeps the counts", (_, item) => {
      const page = reviewQueuePageSchema.parse({
        data: [item, { ...ITEM, id: "b" }],
        meta: META,
      });

      expect(page.items.map(({ id }) => id)).toEqual(["b"]);
      expect(page.totalCount).toBe(101);
    });
  });

  describe("given something that is not a page", () => {
    it.each([
      ["a list", []],
      ["no meta", { data: [] }],
      ["a page from 0", { data: [], meta: { ...META, page: 0 } }],
    ])("fails for %s", (_, body) => {
      expect(reviewQueuePageSchema.safeParse(body).success).toBe(false);
    });
  });
});
