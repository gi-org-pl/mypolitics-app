import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { useBasicsTab } from "./useBasicsTab";

const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));

const render = (draft: QuizDraft) =>
  renderHook(() => useBasicsTab(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={draft}>{children}</EditorDraftScene>
      </I18nProvider>
    ),
  }).result.current;

describe("useBasicsTab()", () => {
  describe("given a draft on a computer", () => {
    it("groups the orientations, finds each by id and takes edits", () => {
      const tab = render(createTestDraft());

      expect(tab.groups.map(({ label }) => label)).toEqual(["Idee"]);
      expect(tab.orientations.get(ORIENTATION_A)?.name).toBe("Miasto pieszych");
      expect(tab.isPhone).toBe(false);
      expect(tab.isReadOnly).toBe(false);
    });
  });

  describe("given a draft waiting for review on a phone", () => {
    it("takes no edits", () => {
      isPhone.current = true;
      const tab = render({ ...createTestDraft(), status: "in_review" });

      expect(tab.isPhone).toBe(true);
      expect(tab.isReadOnly).toBe(true);
    });
  });
});
