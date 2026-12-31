import { describe, expect, it } from "vitest";

import { createMyQuiz, DRAFT_SUMMARY } from "./myQuizzes.fixtures";
import { toMyQuizFromDraft } from "./toMyQuizFromDraft";

const READ_DRAFT = {
  ...DRAFT_SUMMARY,
  source: { surveyId: "s1", importedAt: "2026-12-05T10:00:00.000Z" },
};

describe("toMyQuizFromDraft()", () => {
  describe("given a draft of this browser", () => {
    it("keeps where it is, its counts and its last change", () => {
      expect(toMyQuizFromDraft(DRAFT_SUMMARY)).toEqual({
        id: "d1",
        source: "device",
        title: "Szkoła marzeń",
        status: "draft",
        changedAt: "2026-12-06T08:00:00.000Z",
        questionCount: 12,
        orientationCount: 4,
      });
    });
  });

  describe("given a draft sent for review", () => {
    it("waits for review", () => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, status: "in_review" }).status,
      ).toBe("in-review");
    });
  });

  describe("given a draft without a title", () => {
    it.each([undefined, "", "   "])("has no title for %j", (title) => {
      expect(toMyQuizFromDraft({ ...DRAFT_SUMMARY, title }).title).toBe(
        undefined,
      );
    });
  });

  describe("given a draft a reviewer returned", () => {
    it("is returned, and carries the note", () => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, reviewNote: "Fix the axes" }),
      ).toMatchObject({ status: "returned", reviewNote: "Fix the axes" });
    });
  });

  describe("given a draft without a note", () => {
    it("is a draft with no note", () => {
      expect(toMyQuizFromDraft(DRAFT_SUMMARY)).not.toHaveProperty("reviewNote");
    });
  });

  describe("given an approved draft", () => {
    it("is published when its copy is public", () => {
      expect(
        toMyQuizFromDraft({
          ...DRAFT_SUMMARY,
          status: "approved",
          publication: { surveyId: "s1", isPublic: true, status: "approved" },
        }).status,
      ).toBe("published");
    });

    it.each([
      [
        "a copy that is not public",
        { surveyId: "s1", isPublic: false, status: "approved" as const },
      ],
      ["no copy", undefined],
    ])("is unlisted with %s", (_, publication) => {
      expect(
        toMyQuizFromDraft({ ...DRAFT_SUMMARY, status: "approved", publication })
          .status,
      ).toBe("unlisted");
    });
  });

  describe("given a draft whose copy the account lists as published", () => {
    it("names the copy and has the address of its page", () => {
      const copy = createMyQuiz({
        id: "s1",
        source: "account",
        status: "published",
        address: "woda",
      });

      expect(toMyQuizFromDraft(DRAFT_SUMMARY, copy)).toMatchObject({
        id: "d1",
        source: "device",
        publishedId: "s1",
        address: "woda",
      });
    });
  });

  describe("given a draft whose copy is not published", () => {
    it("has neither", () => {
      const quiz = toMyQuizFromDraft(
        DRAFT_SUMMARY,
        createMyQuiz({ id: "s1", source: "account", status: "in-review" }),
      );

      expect(quiz).not.toHaveProperty("publishedId");
      expect(quiz).not.toHaveProperty("address");
    });
  });

  describe("given a draft with a copy on the account", () => {
    it.each([
      ["draft", true],
      ["back_for_fixes", true],
      ["in_review", true],
      ["approved", undefined],
      ["rejected", undefined],
    ] as const)(
      "marks a copy deleted with the draft (%s: %s)",
      (status, hasAccountCopy) => {
        expect(
          toMyQuizFromDraft({
            ...DRAFT_SUMMARY,
            publication: { surveyId: "s1", isPublic: false, status },
          }).hasAccountCopy,
        ).toBe(hasAccountCopy);
      },
    );
  });

  describe("given a draft whose copy a newer version replaced", () => {
    it("is an older version, not a live published quiz", () => {
      expect(
        toMyQuizFromDraft({
          ...DRAFT_SUMMARY,
          status: "approved",
          publication: { surveyId: "s1", isPublic: true, status: "replaced" },
        }).status,
      ).toBe("replaced");
    });
  });

  describe("given a draft whose copy the review closed", () => {
    it.each(["rejected", "removed"] as const)(
      "says it was %s, with the reason",
      (status) => {
        expect(
          toMyQuizFromDraft({
            ...DRAFT_SUMMARY,
            reviewNote: "Pytania obrażają.",
            publication: { surveyId: "s1", isPublic: false, status },
          }),
        ).toMatchObject({ status, reviewNote: "Pytania obrażają." });
      },
    );

    it("waits for review once it is sent again", () => {
      expect(
        toMyQuizFromDraft({
          ...DRAFT_SUMMARY,
          status: "in_review",
          publication: { surveyId: "s1", isPublic: false, status: "rejected" },
        }).status,
      ).toBe("in-review");
    });
  });

  describe("given a draft with a copy on the account", () => {
    it("is the version its copy is", () => {
      const version = {
        id: "s2",
        previousVersionId: "s1",
        createdAt: "2026-12-05T10:00:00.000Z",
      };

      expect(
        toMyQuizFromDraft(
          READ_DRAFT,
          createMyQuiz({ id: "s2", source: "account", version }),
          createMyQuiz({ id: "s1", source: "account", status: "published" }),
        ).version,
      ).toEqual(version);
    });
  });

  describe("given a draft read from a quiz of the account", () => {
    it.each(["published", "unlisted", "replaced"] as const)(
      "is the next version of a quiz that is %s",
      (status) => {
        expect(
          toMyQuizFromDraft(
            READ_DRAFT,
            undefined,
            createMyQuiz({ id: "s1", source: "account", status }),
          ).version,
        ).toEqual({
          id: "device-d1",
          previousVersionId: "s1",
          createdAt: "2026-12-05T10:00:00.000Z",
        });
      },
    );

    it.each(["draft", "returned", "in-review", "rejected", "removed"] as const)(
      "is a quiz of its own next to one that is %s",
      (status) => {
        expect(
          toMyQuizFromDraft(
            READ_DRAFT,
            undefined,
            createMyQuiz({ id: "s1", source: "account", status }),
          ),
        ).not.toHaveProperty("version");
      },
    );
  });

  describe("given a draft read from a quiz the account does not list", () => {
    it("is a quiz of its own", () => {
      expect(toMyQuizFromDraft(READ_DRAFT)).not.toHaveProperty("version");
    });
  });
});
