import { describe, expect, it, vi } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { loadMyQuizPreview } from "./loadMyQuizPreview";
import { createMyQuiz } from "./myQuizzes.fixtures";

const SURVEY = createSurvey({
  orientations: [createOrientation("a", "Zieloni", { color: "#4EB96F" })],
});

const setUp = () => {
  const store = {
    load: vi.fn().mockResolvedValue({ ok: true, draft: createTestDraft() }),
  };
  const readSurvey = vi
    .fn()
    .mockResolvedValue({ status: SurveyLoadStatus.Ready, survey: SURVEY });
  const readResultCount = vi.fn().mockResolvedValue(1240);

  return {
    store,
    readSurvey,
    readResultCount,
    sources: { store, language: "pl", readSurvey, readResultCount },
  };
};

describe("loadMyQuizPreview()", () => {
  describe("given a draft of this browser", () => {
    it("reads it from the store and asks the API nothing", async () => {
      const { store, readSurvey, sources } = setUp();

      const preview = await loadMyQuizPreview(
        createMyQuiz({ id: "d1" }),
        sources,
      );

      expect(store.load).toHaveBeenCalledWith("d1");
      expect(readSurvey).not.toHaveBeenCalled();
      expect(preview?.colors).toEqual(["#4E8EAC"]);
    });
  });

  describe("given a draft the store cannot give", () => {
    it("gives nothing, whether the store answers so or rejects", async () => {
      const { store, sources } = setUp();

      store.load.mockResolvedValueOnce({ ok: false, error: "not-found" });
      expect(await loadMyQuizPreview(createMyQuiz(), sources)).toBeUndefined();

      store.load.mockRejectedValueOnce(new Error("blocked"));
      expect(await loadMyQuizPreview(createMyQuiz(), sources)).toBeUndefined();
    });
  });

  describe("given a draft of the account", () => {
    it("reads the quiz in the language asked for and no result count", async () => {
      const { readSurvey, readResultCount, sources } = setUp();

      const preview = await loadMyQuizPreview(
        createMyQuiz({ id: "a1", source: "account" }),
        sources,
      );

      expect(readSurvey).toHaveBeenCalledWith("a1", "pl");
      expect(readResultCount).not.toHaveBeenCalled();
      expect(preview).toEqual({
        colors: ["#4EB96F"],
        orientations: [{ imageUrl: undefined, color: "#4EB96F" }],
        questionCount: SURVEY.questions.length,
        resultCount: undefined,
      });
    });
  });

  describe.each(["published", "unlisted"] as const)(
    "given an approved quiz (%s)",
    (status) => {
      it("adds its result count", async () => {
        const { readResultCount, sources } = setUp();

        const preview = await loadMyQuizPreview(
          createMyQuiz({ id: "a2", source: "account", status }),
          sources,
        );

        expect(readResultCount).toHaveBeenCalledWith("a2");
        expect(preview?.resultCount).toBe(1240);
      });
    },
  );

  describe("given a quiz of the account the API does not give", () => {
    it("gives nothing", async () => {
      const { readSurvey, sources } = setUp();

      readSurvey.mockResolvedValueOnce({ status: SurveyLoadStatus.Failed });

      expect(
        await loadMyQuizPreview(
          createMyQuiz({ source: "account", status: "in-review" }),
          sources,
        ),
      ).toBeUndefined();
    });
  });
});
