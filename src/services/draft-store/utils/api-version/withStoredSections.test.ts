import { describe, expect, it } from "vitest";

import type { PublicationLink } from "@/types/survey-publish";

import { withStoredSections } from "./withStoredSections";

const LINK: PublicationLink = {
  draftId: "d1",
  surveyId: "v1",
  status: "draft",
  isPublic: false,
  sent: null,
  ids: { c1: "api-c1" },
  questionIds: { q1: "api-q1" },
  sectionIds: { m1: "api-m1", m2: "own-m2" },
  orphanedSurveyIds: [],
};

describe("withStoredSections()", () => {
  describe("given a version the API has some of the sections of", () => {
    it("keeps only those, and everything else as it was", () => {
      expect(
        withStoredSections(LINK, [{ id: "api-m1", type: "header" }]),
      ).toEqual({ ...LINK, sectionIds: { m1: "api-m1" } });
    });
  });

  describe("given a version the API has no sections of", () => {
    it("keeps none", () => {
      expect(withStoredSections(LINK, []).sectionIds).toEqual({});
    });
  });
});
