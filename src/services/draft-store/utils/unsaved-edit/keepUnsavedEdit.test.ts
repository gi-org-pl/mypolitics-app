import { afterEach, describe, expect, it, vi } from "vitest";

import { MAX_UNSAVED_EDIT_LENGTH } from "@/constants/draft-store";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { keepUnsavedEdit } from "./keepUnsavedEdit";
import { readUnsavedEdit } from "./readUnsavedEdit";
import { toDraftFingerprint } from "./toDraftFingerprint";

const titled = (value: string) => ({
  ...createTestDraft(),
  copies: [{ key: "title", lang: "pl", value }],
});

const keptTitle = () => readUnsavedEdit(DRAFT_ID)?.draft.copies[0]?.value;

describe("keepUnsavedEdit()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  describe("given an edit made in an account's session", () => {
    it("keeps the draft, its revision and the account", () => {
      const draft = titled("A");

      keepUnsavedEdit({ draft, revision: 3, accountId: "account-1" });

      expect(readUnsavedEdit(DRAFT_ID)).toEqual({
        draft,
        revision: 3,
        accountId: "account-1",
      });
    });
  });

  describe("given another version whose save is on its way", () => {
    it("remembers that version", () => {
      const saving = titled("A");

      keepUnsavedEdit({ draft: titled("B"), revision: 3 }, saving);

      expect(readUnsavedEdit(DRAFT_ID)?.savingFingerprint).toBe(
        toDraftFingerprint(saving),
      );
    });
  });

  describe("given an edit whose own save is on its way", () => {
    it("remembers no other version", () => {
      const draft = titled("A");

      keepUnsavedEdit({ draft, revision: 3 }, draft);

      expect(readUnsavedEdit(DRAFT_ID)).not.toHaveProperty("savingFingerprint");
    });
  });

  describe("given an edit too long for the storage", () => {
    it("keeps nothing, not even the earlier edit", () => {
      keepUnsavedEdit({ draft: titled("A"), revision: 3 });
      keepUnsavedEdit({
        draft: titled("B".repeat(MAX_UNSAVED_EDIT_LENGTH)),
        revision: 3,
      });

      expect(localStorage).toHaveLength(0);
    });
  });

  describe("when the storage is full", () => {
    it("does not throw, and keeps nothing", () => {
      keepUnsavedEdit({ draft: titled("A"), revision: 3 });
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new DOMException("full", "QuotaExceededError");
      });

      expect(() =>
        keepUnsavedEdit({ draft: titled("B"), revision: 3 }),
      ).not.toThrow();
      expect(keptTitle()).toBeUndefined();
    });
  });

  describe("when the browser blocks the storage", () => {
    it("does not throw, and reads nothing", () => {
      vi.spyOn(globalThis, "localStorage", "get").mockImplementation(() => {
        throw new DOMException("blocked", "SecurityError");
      });

      expect(() =>
        keepUnsavedEdit({ draft: titled("A"), revision: 3 }),
      ).not.toThrow();
      expect(keptTitle()).toBeUndefined();
    });
  });
});
