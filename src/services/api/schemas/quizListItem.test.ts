import { describe, expect, it } from "vitest";

import { quizListDetailsSchema, quizListItemSchema } from "./quizListItem";

describe("quizListItemSchema", () => {
  describe("given an item with only its identifier and title", () => {
    it("reads it, with nothing in place of the rest", () => {
      expect(quizListItemSchema.parse({ id: " a ", title: " Quiz " })).toEqual({
        id: "a",
        title: "Quiz",
      });
    });
  });

  describe("given fields of another shape", () => {
    it("reads the item without them", () => {
      expect(
        quizListItemSchema.parse({
          id: "a",
          title: "Quiz",
          description: null,
          questionCount: -1,
          tags: "listing",
          slugs: null,
          project: { totalSolvedSurveys: 3 },
          orientations: {},
          averageFinishTime: "10",
          createdAt: 5,
        }),
      ).toEqual({ id: "a", title: "Quiz" });
    });

    it("keeps a project whose count is missing", () => {
      expect(
        quizListItemSchema.parse({
          id: "a",
          title: "Quiz",
          project: { id: "p", totalSolvedSurveys: null },
        }).project,
      ).toEqual({ id: "p" });
    });
  });

  describe("given an item without an identifier or a title", () => {
    it.each([{ title: "Quiz" }, { id: "a", title: "  " }])(
      "does not read it (%o)",
      (item) => {
        expect(quizListItemSchema.safeParse(item).success).toBe(false);
      },
    );
  });
});

describe("quizListDetailsSchema", () => {
  describe("given a whole quiz", () => {
    it("takes what the list leaves out and nothing else", () => {
      expect(
        quizListDetailsSchema.parse({
          id: "a",
          title: "Quiz",
          averageFinishTime: 7,
          createdAt: "2026-12-01T10:00:00.000Z",
          orientations: [{ id: "o" }],
        }),
      ).toEqual({
        averageFinishTime: 7,
        createdAt: "2026-12-01T10:00:00.000Z",
        orientations: [{ id: "o" }],
      });
    });
  });
});
