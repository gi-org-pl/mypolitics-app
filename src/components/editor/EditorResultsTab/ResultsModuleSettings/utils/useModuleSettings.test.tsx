import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useModuleSettings } from "./useModuleSettings";

const setup = () => {
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  const { result } = renderHook(() => useModuleSettings(MODULE_ID), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          {children}
        </EditorDraftScene>
      </I18nProvider>
    ),
  });
  const last = () =>
    onChange.mock.calls.at(-1)?.[0].resultModules[0] as
      | QuizDraft["resultModules"][number]
      | undefined;

  return { settings: result.current, last, onChange };
};

describe("useModuleSettings()", () => {
  describe("given a draft", () => {
    it("reads the language, the orientations by kind and the axes", () => {
      const { settings } = setup();

      expect(settings.lang).toBe("pl");
      expect(settings.orientationGroups.map(({ label }) => label)).toEqual([
        "Idee",
      ]);
      expect(settings.axes).toEqual([
        { id: AXIS_ID, kind: "regular", name: "Transport" },
      ]);
    });
  });

  describe("when a control changes the module", () => {
    it("writes a value and removes it again", () => {
      const { settings, last } = setup();

      act(() => settings.setValue("description", { pl: "Opis" }));
      expect(last()?.values).toEqual([
        { key: "description", value: { pl: "Opis" } },
      ]);

      act(() => settings.removeValue("description"));
      expect(last()?.values).toEqual([]);
    });

    it("writes the orientations and the axes", () => {
      const { settings, last } = setup();

      act(() => settings.setOrientations([ORIENTATION_B]));
      expect(last()?.orientationIds).toEqual([ORIENTATION_B]);

      act(() => settings.setAxes([AXIS_ID]));
      expect(last()?.axisIds).toEqual([AXIS_ID]);
    });

    it("removes the module from the draft", () => {
      const { settings, onChange } = setup();

      act(() => settings.remove());

      expect(onChange.mock.calls[0][0].resultModules).toEqual([]);
    });
  });
});
