import { describe, expect, it } from "vitest";

import type { AdminQuizEntry } from "@/types/admin-quizzes";

import { createAdminQuiz } from "../createAdminQuiz.fixtures";
import { addTakenOverSlugs } from "./addTakenOverSlugs";

const LIVE = createAdminQuiz({ id: "live", status: "PUBLISHED" });

const takenOverBy = (change: Partial<AdminQuizEntry>, previous = LIVE) =>
  addTakenOverSlugs([
    createAdminQuiz({
      id: "new",
      slugs: [],
      previousVersionId: "live",
      ...change,
    }),
    previous,
  ])[0].takenOverSlugs;

describe("addTakenOverSlugs()", () => {
  describe("given a new version without an address", () => {
    it("has the ones of its previous version", () => {
      expect(takenOverBy({})).toEqual(["budzet"]);
    });

    it("has none when that version has none", () => {
      expect(takenOverBy({}, { ...LIVE, slugs: [] })).toBeUndefined();
    });

    it("has none when that version is not in the project", () => {
      expect(takenOverBy({ previousVersionId: "other" })).toBeUndefined();
    });
  });

  describe("given a version that needs no address", () => {
    it.each<Partial<AdminQuizEntry>>([
      { slugs: ["nowy-budzet"] },
      { status: "REJECTED" },
    ])("has none (%o)", (change) => {
      expect(takenOverBy(change)).toBeUndefined();
    });
  });
});
