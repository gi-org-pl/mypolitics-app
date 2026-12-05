import { describe, expect, it } from "vitest";

import type { QuizDraftMigrations } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { migrateQuizDraft } from "./migrateQuizDraft";

// A synthetic version 0, as a fixture of the pattern every real step follows:
// the old document in, the new document out. Version 0 kept the title as a
// plain field and had no `copies` on the quiz.
const createVersionZeroDraft = () => {
  const { copies, ...rest } = createTestDraft();

  return { ...rest, schemaVersion: 0, title: copies[0].value };
};

const fromVersionZero: QuizDraftMigrations = {
  0: (document) => {
    const { title, ...rest } = document as { title: string };

    return { ...rest, copies: [{ key: "title", lang: "pl", value: title }] };
  },
};

describe("migrateQuizDraft()", () => {
  describe("given a document of the current version", () => {
    it("reads it unchanged - v1 to v1 is the identity", () => {
      expect(migrateQuizDraft(createTestDraft())).toEqual({
        ok: true,
        draft: createTestDraft(),
        notices: [],
      });
    });
  });

  describe("given a synthetic version 0 document", () => {
    it("runs the step and returns a valid version 1 draft", () => {
      expect(
        migrateQuizDraft(createVersionZeroDraft(), fromVersionZero),
      ).toEqual({ ok: true, draft: createTestDraft(), notices: [] });
    });
  });

  describe("given an older document with no step for its version", () => {
    it("fails the migration", () => {
      expect(migrateQuizDraft(createVersionZeroDraft(), {})).toEqual({
        ok: false,
        error: "migration-failed",
        version: 0,
      });
    });
  });

  describe("given a step that throws", () => {
    it("fails the migration and leaves the input untouched", () => {
      const input = createVersionZeroDraft();
      const snapshot = structuredClone(input);
      const throwing: QuizDraftMigrations = {
        0: () => {
          throw new Error("broken step");
        },
      };

      expect(migrateQuizDraft(input, throwing)).toEqual({
        ok: false,
        error: "migration-failed",
        version: 0,
      });
      expect(input).toEqual(snapshot);
    });
  });

  describe("given a document newer than the app", () => {
    it("refuses to read it, with its version", () => {
      expect(
        migrateQuizDraft({ ...createTestDraft(), schemaVersion: 2 }),
      ).toEqual({ ok: false, error: "newer-version", version: 2 });
    });
  });

  describe("given a missing, fractional or negative version", () => {
    it("refuses it as not a draft", () => {
      for (const schemaVersion of [undefined, 1.5, -1, "1"]) {
        expect(migrateQuizDraft({ schemaVersion })).toEqual({
          ok: false,
          error: "not-a-draft",
        });
      }

      expect(migrateQuizDraft("text")).toEqual({
        ok: false,
        error: "not-a-draft",
      });
    });
  });
});
