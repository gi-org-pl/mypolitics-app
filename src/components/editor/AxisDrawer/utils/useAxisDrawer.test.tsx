import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  createReadySampleQuiz,
  SAMPLE_AXIS_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useAxisDrawer } from "./useAxisDrawer";

const [TRANSPORT, BUDGET] = SAMPLE_AXIS_IDS;

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>
    <EditorDraftScene draft={createReadySampleQuiz()}>
      {children}
    </EditorDraftScene>
  </I18nProvider>
);

describe("useAxisDrawer()", () => {
  describe("given the module's axes", () => {
    it("gives their rows in the module's order, without unknown ones", () => {
      const { result } = renderHook(
        () => useAxisDrawer([BUDGET, "unknown", TRANSPORT], vi.fn()),
        { wrapper },
      );

      expect(result.current.axes.map(({ name }) => name)).toEqual([
        "Budżet",
        "Transport",
      ]);
    });

    it("gives the quiz's orientations in groups for the pickers", () => {
      const { result } = renderHook(() => useAxisDrawer([BUDGET], vi.fn()), {
        wrapper,
      });

      expect(result.current.groups.length).toBeGreaterThan(0);
      expect(result.current.headingId).toBeTruthy();
    });
  });
});
