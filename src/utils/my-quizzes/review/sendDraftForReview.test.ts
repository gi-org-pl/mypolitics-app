import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createReadyDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { sendDraftForReview } from "./sendDraftForReview";

const createStore = (draft: QuizDraft = createReadyDraft()) => ({
  load: vi.fn().mockResolvedValue({ ok: true, draft }),
  requestReview: vi.fn().mockResolvedValue({ ok: true, revision: 8 }),
});

describe("sendDraftForReview()", () => {
  it("sends the draft at the revision it is stored at", async () => {
    const store = createStore({ ...createReadyDraft(), revision: 7 });

    expect(await sendDraftForReview(store, "d1")).toBe(true);
    expect(store.requestReview).toHaveBeenCalledWith("d1", 7);
  });

  describe("given a draft that waits for review already", () => {
    it("counts as sent without a second send", async () => {
      const store = createStore({ ...createReadyDraft(), status: "in_review" });

      expect(await sendDraftForReview(store, "d1")).toBe(true);
      expect(store.requestReview).not.toHaveBeenCalled();
    });

    it("counts as sent when the store learns it only then", async () => {
      const store = createStore();
      store.requestReview.mockResolvedValue({ ok: false, error: "in-review" });

      expect(await sendDraftForReview(store, "d1")).toBe(true);
    });
  });

  describe("given a draft with something to complete", () => {
    it("is refused before anything reaches the account", async () => {
      const store = createStore({ ...createReadyDraft(), questions: [] });

      expect(await sendDraftForReview(store, "d1")).toBe("not-ready");
      expect(store.requestReview).not.toHaveBeenCalled();
    });
  });

  it.each([
    ["signed-out", "signed-out"],
    ["not-ready", "not-ready"],
    ["in-use", "in-use"],
    ["unsupported-language", "unsupported-language"],
    ["account-conflict", "changed-elsewhere"],
    ["storage", false],
  ])("reads the store's refusal %s as %s", async (error, outcome) => {
    const store = createStore();
    store.requestReview.mockResolvedValue({ ok: false, error });

    expect(await sendDraftForReview(store, "d1")).toBe(outcome);
  });

  it("is not sent when the draft is gone or the store throws", async () => {
    const gone = createStore();
    gone.load.mockResolvedValue({ ok: false, error: "not-found" });
    const broken = createStore();
    broken.requestReview.mockRejectedValue(new Error("blocked"));

    expect(await sendDraftForReview(gone, "d1")).toBe(false);
    expect(await sendDraftForReview(broken, "d1")).toBe(false);
  });
});
