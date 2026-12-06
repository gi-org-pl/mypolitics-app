import { describe, expect, it } from "vitest";

import type { AdminQuizFilter, AdminSurvey } from "@/types/admin";

import { filterAdminSurveys } from "./filterAdminSurveys";

const SURVEYS: AdminSurvey[] = [
  { id: "a", title: "Quiz o klimacie", status: "IN_REVIEW" },
  { id: "b", title: "Quiz o podatkach", status: "APPROVED" },
  { id: "c", title: "Szkic o klimacie", status: "DRAFT" },
];

const idsOf = (surveys: AdminSurvey[]) => surveys.map((survey) => survey.id);

describe("filterAdminSurveys()", () => {
  describe("given a filter", () => {
    it.each<[AdminQuizFilter, string[]]>([
      ["in-review", ["a"]],
      ["approved", ["b"]],
      ["draft", ["c"]],
      ["all", ["a", "b", "c"]],
    ])("%s keeps %j", (filter, ids) => {
      expect(idsOf(filterAdminSurveys(SURVEYS, filter, ""))).toEqual(ids);
    });
  });

  describe("given a search", () => {
    it("keeps the titles that contain it, whatever the letter case", () => {
      expect(idsOf(filterAdminSurveys(SURVEYS, "all", " KLIMACIE "))).toEqual([
        "a",
        "c",
      ]);
    });
  });
});
