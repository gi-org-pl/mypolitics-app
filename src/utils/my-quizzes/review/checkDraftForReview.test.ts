import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createReadyDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { checkDraftForReview } from "./checkDraftForReview";

const VERSION_TARGET = { surveyId: "s1", needsOwner: false, publishes: false };

const createStore = (draft: QuizDraft) => ({
  load: vi.fn().mockResolvedValue({ ok: true, draft }),
  readVersionTarget: vi.fn().mockResolvedValue(VERSION_TARGET),
});

describe("checkDraftForReview()", () => {
  it("lets a ready draft go", async () => {
    expect(
      await checkDraftForReview(createStore(createReadyDraft()), "d1"),
    ).toEqual({ blockingCount: 0, needsChoice: false });
  });

  it("counts the things to complete", async () => {
    const draft = createReadyDraft();

    draft.axes[0].sides.end = [];
    draft.questions[1].copies = [];

    expect(
      (await checkDraftForReview(createStore(draft), "d1"))?.blockingCount,
    ).toBe(2);
  });

  describe("given a draft made from a quiz of the API", () => {
    const createFromApi = (): QuizDraft => ({
      ...createReadyDraft(),
      source: { kind: "api", ref: "s1", importedAt: "2026-12-01T10:00:00Z" },
    });

    it("leaves the choice of a new version to the editor", async () => {
      expect(
        (await checkDraftForReview(createStore(createFromApi()), "d1"))
          ?.needsChoice,
      ).toBe(true);
    });

    it("needs no choice when it cannot replace that quiz", async () => {
      const store = createStore(createFromApi());
      store.readVersionTarget.mockResolvedValue(undefined);

      expect((await checkDraftForReview(store, "d1"))?.needsChoice).toBe(false);
    });
  });

  it.each([
    ["is gone", vi.fn().mockResolvedValue({ ok: false, error: "not-found" })],
    ["cannot be read", vi.fn().mockRejectedValue(new Error("blocked"))],
  ])("says nothing about a draft that %s", async (_, load) => {
    expect(await checkDraftForReview({ load }, "d1")).toBeUndefined();
  });
});
