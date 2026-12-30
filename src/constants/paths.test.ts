import { describe, expect, it } from "vitest";

import { PATHS } from "./paths";

describe("PATHS.quiz()", () => {
  describe("given a slug", () => {
    it("returns the address of a quiz", () => {
      expect(PATHS.quiz("mypolitics")).toBe("/quizzes/mypolitics");
      expect(PATHS.quiz("prezydencki2025")).toBe("/quizzes/prezydencki2025");
    });

    it("leaves the letter case of the slug as it is", () => {
      expect(PATHS.quiz("MyPolitics")).toBe("/quizzes/MyPolitics");
    });

    it("puts the quiz under the address of the quizzes", () => {
      expect(PATHS.quiz("mypolitics")).toBe(`${PATHS.quizzes}/mypolitics`);
    });
  });

  describe("given a slug with characters an address gives a meaning to", () => {
    it("keeps them from changing the address", () => {
      expect(PATHS.quiz("a/b?c#d e")).toBe("/quizzes/a%2Fb%3Fc%23d%20e");
    });
  });
});

describe("PATHS.survey()", () => {
  describe("given a slug", () => {
    it("returns the address of the questionnaire of a quiz", () => {
      expect(PATHS.survey("mypolitics")).toBe("/surveys/mypolitics");
      expect(PATHS.survey("MyPolitics")).toBe("/surveys/MyPolitics");
    });

    it("is not the address of the landing page of the quiz", () => {
      expect(PATHS.survey("mypolitics")).not.toBe(PATHS.quiz("mypolitics"));
    });
  });

  describe("given a slug and a comparison link", () => {
    it("carries the link to join once the quiz is finished", () => {
      expect(
        PATHS.survey("mypolitics", new URLSearchParams({ compare: "a.b" })),
      ).toBe("/surveys/mypolitics?compare=a.b");
    });
  });

  describe("given a slug with characters an address gives a meaning to", () => {
    it("keeps them from changing the address", () => {
      expect(PATHS.survey("a/b?c#d e")).toBe("/surveys/a%2Fb%3Fc%23d%20e");
    });
  });
});

describe("PATHS.result()", () => {
  describe("given a result identifier", () => {
    it("returns the address of a result", () => {
      expect(PATHS.result("3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11")).toBe(
        "/results/3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11",
      );
    });
  });

  describe("given a result identifier and a comparison link", () => {
    it("carries the people compared with the result", () => {
      expect(PATHS.result("a", new URLSearchParams({ compare: "a.b" }))).toBe(
        "/results/a?compare=a.b",
      );
    });

    it("keeps a link from changing the address", () => {
      expect(
        PATHS.result("a", new URLSearchParams({ compare: "b&c", name: "d#e" })),
      ).toBe("/results/a?compare=b%26c&name=d%23e");
    });

    it("adds no query for an empty link", () => {
      expect(PATHS.result("a", new URLSearchParams())).toBe("/results/a");
    });
  });

  describe("given an identifier with characters an address gives a meaning to", () => {
    it("keeps them from changing the address", () => {
      expect(PATHS.result("a/b?c#d e")).toBe("/results/a%2Fb%3Fc%23d%20e");
    });
  });
});

describe("PATHS.editorDraft()", () => {
  describe("given a draft id", () => {
    it("returns the address of the draft in the editor", () => {
      expect(PATHS.editorDraft("d1")).toBe("/editor/d1");
    });
  });

  describe("given a draft id and a tab", () => {
    it("opens the draft on that tab", () => {
      expect(PATHS.editorDraft("a/b", "results")).toBe(
        "/editor/a%2Fb?tab=results",
      );
    });
  });
});

describe("PATHS.editorTry()", () => {
  describe("given a draft id", () => {
    it("returns the address of trying the draft", () => {
      expect(PATHS.editorTry("d1")).toBe("/editor/d1/try");
    });
  });

  describe("given a draft id and the tab it is tried from", () => {
    it("keeps the tab to come back to", () => {
      expect(PATHS.editorTry("d1", "questions")).toBe(
        "/editor/d1/try?tab=questions",
      );
    });
  });
});

describe("the addresses of the moderation panel", () => {
  it("lists the quizzes, with a filter when one is given", () => {
    expect(PATHS.adminQuizzes()).toBe("/admin/quizzes");
    expect(PATHS.adminQuizzes("all")).toBe("/admin/quizzes?status=all");
  });

  it("puts a quiz and an account under their lists", () => {
    expect(PATHS.adminQuiz("a/b")).toBe("/admin/quizzes/a%2Fb");
    expect(PATHS.adminQuizEditor("a/b")).toBe("/admin/quizzes/a%2Fb/editor");
    expect(PATHS.adminAccount("a/b")).toBe("/admin/accounts/a%2Fb");
    expect(PATHS.adminAccounts).toBe("/admin/accounts");
  });
});
