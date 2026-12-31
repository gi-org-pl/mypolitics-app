import { afterEach, describe, expect, it } from "vitest";

import { UNSAVED_EDIT_STORAGE_KEY_PREFIX } from "@/constants/draft-store";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { readUnsavedEdit } from "./readUnsavedEdit";

describe("readUnsavedEdit()", () => {
  afterEach(() => {
    localStorage.clear();
  });

  it.each([
    ["not JSON", "{"],
    ["something else", JSON.stringify({ revision: 1 })],
    [
      "a draft of a newer version of the app",
      JSON.stringify({
        revision: 0,
        draft: { ...createTestDraft(), schemaVersion: 99 },
      }),
    ],
    [
      "another draft",
      JSON.stringify({
        revision: 0,
        draft: { ...createTestDraft(), id: "another" },
      }),
    ],
  ])("finds nothing in %s", (_, text) => {
    localStorage.setItem(`${UNSAVED_EDIT_STORAGE_KEY_PREFIX}${DRAFT_ID}`, text);

    expect(readUnsavedEdit(DRAFT_ID)).toBeUndefined();
  });
});
