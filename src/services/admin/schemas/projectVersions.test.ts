import { describe, expect, it } from "vitest";

import { projectVersionsSchema } from "./projectVersions";

const version = (
  id: string,
  status: string,
  previousVersionId?: string | null,
) => ({
  id,
  title: "Woda",
  status,
  version: "1.0.0",
  previousVersionId,
  createdAt: "2026-12-01T10:00:00.000Z",
  statusChanges: [],
});

describe("projectVersionsSchema", () => {
  describe("given a page of the history", () => {
    it("numbers the versions from the oldest one", () => {
      expect(
        projectVersionsSchema.parse({
          data: [version("b", "DRAFT", "a"), version("a", "PUBLISHED")],
          meta: { totalCount: 2 },
        }),
      ).toEqual([
        {
          id: "b",
          number: 2,
          status: "DRAFT",
          previousVersionId: "a",
          createdAt: "2026-12-01T10:00:00.000Z",
        },
        {
          id: "a",
          number: 1,
          status: "PUBLISHED",
          previousVersionId: null,
          createdAt: "2026-12-01T10:00:00.000Z",
        },
      ]);
    });
  });

  describe("given a version in a status the app does not know", () => {
    it("leaves it out, and the others keep their numbers", () => {
      expect(
        projectVersionsSchema
          .parse({
            data: [
              version("c", "DRAFT"),
              version("b", "FROZEN"),
              version("a", "PUBLISHED"),
            ],
            meta: { totalCount: 3 },
          })
          .map(({ id, number }) => [id, number]),
      ).toEqual([
        ["c", 3],
        ["a", 1],
      ]);
    });
  });
});
