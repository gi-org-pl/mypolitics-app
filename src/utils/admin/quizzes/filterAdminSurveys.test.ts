import { describe, expect, it } from "vitest";

import type { AdminQuizFilter, AdminSurvey } from "@/types/admin";

import { filterAdminSurveys } from "./filterAdminSurveys";

const SURVEYS: AdminSurvey[] = [
  { id: "a", title: "Quiz o klimacie", status: "READY_FOR_REVIEW" },
  { id: "b", title: "Quiz o podatkach", status: "PUBLISHED" },
  { id: "c", title: "Szkic o klimacie", status: "DRAFT" },
  { id: "d", title: "Poprawki", status: "BACK_FOR_FIXES" },
  { id: "e", title: "Odrzucony", status: "REJECTED" },
  { id: "f", title: "Usunięty", status: "REMOVED" },
  { id: "g", title: "Stara wersja", status: "NEWER_VERSION_PUBLISHED" },
];

const idsOf = (surveys: AdminSurvey[]) => surveys.map((survey) => survey.id);

describe("filterAdminSurveys()", () => {
  describe("given a filter", () => {
    it.each<[AdminQuizFilter, string[]]>([
      ["in-review", ["a"]],
      ["approved", ["b"]],
      ["draft", ["c", "d"]],
      ["closed", ["e", "f", "g"]],
      ["all", ["a", "b", "c", "d", "e", "f", "g"]],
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
