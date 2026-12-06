import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createReadySampleQuiz,
  createSampleQuiz,
  SAMPLE_MODULE_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useResultsTab } from "./useResultsTab";

const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));

const [, BAR_ID, , , MULTI_ID, NOLAN_ID] = SAMPLE_MODULE_IDS;

const setup = (draft: QuizDraft = createReadySampleQuiz()) => {
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  const { result } = renderHook(() => useResultsTab(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={draft} onChange={onChange}>
          {children}
        </EditorDraftScene>
      </I18nProvider>
    ),
  });
  const lastModules = () =>
    onChange.mock.calls.at(-1)?.[0].resultModules as QuizDraft["resultModules"];

  return { result, onChange, lastModules };
};

const withTitle = (id: string, value: Record<string, string>): QuizDraft => {
  const draft = createReadySampleQuiz();

  return {
    ...draft,
    languages: { default: "pl", supported: ["pl", "en"] },
    resultModules: draft.resultModules.map((each) =>
      each.id === id ? { ...each, values: [{ key: "title", value }] } : each,
    ),
  };
};

const titleOf = (modules: QuizDraft["resultModules"], id: string) =>
  modules
    .find((each) => each.id === id)
    ?.values.find(({ key }) => key === "title")?.value;

describe("useResultsTab()", () => {
  describe("given a draft on a computer", () => {
    it("reads the survey with nothing selected", () => {
      const { result } = setup();

      expect(result.current.survey).toBeDefined();
      expect(result.current.isPhone).toBe(false);
      expect(result.current.isReadOnly).toBe(false);
      expect(result.current.hasHeader).toBe(true);
      expect(result.current.selected).toBeUndefined();
      expect(result.current.isAddOpen).toBe(false);
      expect(result.current.isDrawerOpen).toBe(false);
    });

    it("lists only what the results tab is missing", () => {
      expect(setup().result.current.issues).toEqual([]);

      const { issues } = setup(createSampleQuiz()).result.current;

      expect(issues.every(({ tab }) => tab === "results")).toBe(true);
    });

    it("sees no header once the draft has none", () => {
      const draft = createReadySampleQuiz();
      const { result } = setup({
        ...draft,
        resultModules: draft.resultModules.filter(
          ({ type }) => type !== "header",
        ),
      });

      expect(result.current.hasHeader).toBe(false);
    });
  });

  describe("given a draft waiting for review on a phone", () => {
    it("is read only and knows the phone", () => {
      isPhone.current = true;
      const { result } = setup({
        ...createReadySampleQuiz(),
        status: "in_review",
      });

      expect(result.current.isPhone).toBe(true);
      expect(result.current.isReadOnly).toBe(true);
      isPhone.current = false;
    });
  });

  describe("when a module is selected", () => {
    it("opens its settings and closes the add sheet", () => {
      const { result } = setup();

      act(() => result.current.openAdd());
      act(() => result.current.select(BAR_ID));

      expect(result.current.selected?.id).toBe(BAR_ID);
      expect(result.current.isAddOpen).toBe(false);
    });

    it("closes the settings and the drawer", () => {
      const { result } = setup();

      act(() => result.current.select(BAR_ID));
      act(() => result.current.openDrawer());
      expect(result.current.isDrawerOpen).toBe(true);

      act(() => result.current.closeSettings());

      expect(result.current.selected).toBeUndefined();
      expect(result.current.isDrawerOpen).toBe(false);
    });
  });

  describe("when the add sheet is opened", () => {
    it("deselects the module and shows the sheet until it is closed", () => {
      const { result } = setup();

      act(() => result.current.select(BAR_ID));
      act(() => result.current.openAdd());

      expect(result.current.selected).toBeUndefined();
      expect(result.current.isAddOpen).toBe(true);

      act(() => result.current.closeAdd());

      expect(result.current.isAddOpen).toBe(false);
    });
  });

  describe("when the drawer is opened", () => {
    it("is open only while a module is selected", () => {
      const { result } = setup();

      act(() => result.current.openDrawer());
      expect(result.current.isDrawerOpen).toBe(false);

      act(() => result.current.select(NOLAN_ID));
      expect(result.current.isDrawerOpen).toBe(true);

      act(() => result.current.closeDrawer());
      expect(result.current.isDrawerOpen).toBe(false);
    });
  });

  describe("when a module type is added", () => {
    it("appends it with its defaults, selects it and closes the add sheet", () => {
      const { result, lastModules } = setup();
      const before = createReadySampleQuiz().resultModules.length;

      act(() => result.current.openAdd());
      act(() => result.current.add("traits"));

      const added = lastModules().at(-1);

      expect(lastModules()).toHaveLength(before + 1);
      expect(added).toMatchObject({
        type: "traits",
        column: "start",
        orientationIds: [],
        axisIds: [],
        values: [],
        position: before,
      });
      expect(result.current.selected?.id).toBe(added?.id);
      expect(result.current.isAddOpen).toBe(false);
    });
  });

  describe("when the modules are put in a new order", () => {
    it("writes it to the draft", () => {
      const { result, lastModules } = setup();
      const ids = createReadySampleQuiz()
        .resultModules.map(({ id }) => id)
        .reverse();

      act(() => result.current.reorder(ids));

      expect(lastModules().map(({ id }) => id)).toEqual(ids);
    });
  });

  describe("when a module is renamed", () => {
    it("writes the title in the default language", () => {
      const { result, lastModules } = setup();

      act(() => result.current.rename(BAR_ID, "Ranking komitetów"));

      expect(titleOf(lastModules(), BAR_ID)).toEqual({
        pl: "Ranking komitetów",
      });
    });

    it("keeps the other languages when one is emptied", () => {
      const { result, lastModules } = setup(
        withTitle(MULTI_ID, { pl: "Stary", en: "Old" }),
      );

      act(() => result.current.rename(MULTI_ID, ""));

      expect(titleOf(lastModules(), MULTI_ID)).toEqual({ en: "Old" });
    });

    it("removes the key when it is empty in every language", () => {
      const { result, lastModules } = setup(
        withTitle(MULTI_ID, { pl: "Stary" }),
      );

      act(() => result.current.rename(MULTI_ID, ""));

      expect(titleOf(lastModules(), MULTI_ID)).toBeUndefined();
    });

    it("leaves an unknown module as it is", () => {
      const { result, lastModules } = setup();

      act(() => result.current.rename("gone", "Nic"));

      expect(lastModules()).toEqual(createReadySampleQuiz().resultModules);
    });
  });
});
