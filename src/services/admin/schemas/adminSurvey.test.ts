import { describe, expect, it } from "vitest";

import { adminSurveyListResponseSchema } from "./adminSurvey";

describe("adminSurveyListResponseSchema", () => {
  describe("given the list of the API", () => {
    it("keeps the id, the title and the status", () => {
      expect(
        adminSurveyListResponseSchema.parse([
          { id: "a", title: "Quiz A", status: "READY_FOR_REVIEW", extra: 1 },
        ]),
      ).toEqual([{ id: "a", title: "Quiz A", status: "READY_FOR_REVIEW" }]);
    });
  });

  describe("given an item the app cannot read", () => {
    it.each([
      ["an unknown status", { id: "a", title: "A", status: "ARCHIVED" }],
      ["no status", { id: "a", title: "A" }],
      ["no id", { title: "A", status: "DRAFT" }],
      ["not an object", "a"],
    ])("drops the item with %s", (_, item) => {
      expect(
        adminSurveyListResponseSchema.parse([
          item,
          { id: "b", title: "B", status: "DRAFT" },
        ]),
      ).toEqual([{ id: "b", title: "B", status: "DRAFT" }]);
    });
  });

  describe("given something that is not a list", () => {
    it("fails", () => {
      expect(adminSurveyListResponseSchema.safeParse({}).success).toBe(false);
    });
  });
});
