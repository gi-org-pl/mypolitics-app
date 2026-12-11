import { describe, expect, it } from "vitest";

import type { DraftSummary } from "@/types/draft-store";
import type { PublicationLink } from "@/types/survey-publish";

import { withPublication } from "./withPublication";

const SUMMARY: DraftSummary = {
  id: "d1",
  status: "draft",
  updatedAt: "2026-12-06T08:00:00.000Z",
  questionCount: 1,
  orientationCount: 2,
};

const link = (overrides: Partial<PublicationLink>): PublicationLink => ({
  draftId: "d1",
  surveyId: "s1",
  status: "in_review",
  isPublic: false,
  sent: null,
  ids: {},
  questionIds: {},
  sectionIds: {},
  orphanedSurveyIds: [],
  ...overrides,
});

describe("withPublication()", () => {
  describe("given a draft with no copy", () => {
    it("returns the line as it is", () => {
      expect(withPublication(SUMMARY, undefined)).toBe(SUMMARY);
    });
  });

  describe("given a copy that waits for review", () => {
    it("adds the copy and keeps the status of the draft", () => {
      expect(
        withPublication({ ...SUMMARY, status: "in_review" }, link({})),
      ).toMatchObject({
        status: "in_review",
        publication: { surveyId: "s1", isPublic: false, status: "in_review" },
      });
    });
  });

  describe.each(["approved", "replaced"] as const)(
    "given a published copy (%s)",
    (status) => {
      it("gives the draft the approved status", () => {
        expect(
          withPublication(SUMMARY, link({ status, isPublic: true })),
        ).toMatchObject({
          status: "approved",
          publication: { surveyId: "s1", isPublic: true, status },
        });
      });
    },
  );

  describe("given a copy the review closed", () => {
    it("keeps the status of the draft and says how the copy ended", () => {
      expect(
        withPublication(SUMMARY, link({ status: "rejected" })),
      ).toMatchObject({
        status: SUMMARY.status,
        publication: { status: "rejected" },
      });
    });
  });
});
