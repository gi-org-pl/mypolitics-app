import { act, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { CompassSettingsProps } from "@/components/editor/CompassSettings/CompassSettings.types";
import type { ModuleSettingsPanelProps } from "@/components/editor/ModuleSettingsPanel/ModuleSettingsPanel.types";
import type { QuizDraft } from "@/types/quiz-draft";
import {
  createReadySampleQuiz,
  SAMPLE_AXIS_IDS,
  SAMPLE_MODULE_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultsModuleSettings } from "./ResultsModuleSettings";

const captured = vi.hoisted(() => ({
  panel: undefined as ModuleSettingsPanelProps | undefined,
  compass: undefined as CompassSettingsProps | undefined,
}));

vi.mock("@/components/editor/ModuleSettingsPanel/ModuleSettingsPanel", () => ({
  ModuleSettingsPanel: (props: ModuleSettingsPanelProps) => {
    captured.panel = props;
    return (
      <section aria-label="Ustawienia">
        {props.compassSettings}
        <button type="button" onClick={props.onDelete}>
          Usuń
        </button>
      </section>
    );
  },
}));
vi.mock("@/components/editor/CompassSettings/CompassSettings", () => ({
  CompassSettings: (props: CompassSettingsProps) => {
    captured.compass = props;
    return <p>Kompas</p>;
  },
}));

const [, BAR_ID, , , , NOLAN_ID] = SAMPLE_MODULE_IDS;

const setup = (moduleId: string) => {
  const draft = createReadySampleQuiz();
  const module = draft.resultModules.find(({ id }) => id === moduleId);
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  const onEditAxes = vi.fn();
  const onDelete = vi.fn();
  const onClose = vi.fn();

  captured.compass = undefined;
  renderWithI18n(
    <EditorDraftScene draft={draft} onChange={onChange}>
      {module && (
        <ResultsModuleSettings
          module={module}
          onEditAxes={onEditAxes}
          onDelete={onDelete}
          onClose={onClose}
        />
      )}
    </EditorDraftScene>,
  );

  const panel = () => captured.panel as ModuleSettingsPanelProps;
  const lastModule = () =>
    onChange.mock.calls
      .at(-1)?.[0]
      .resultModules.find(({ id }) => id === moduleId);

  return {
    module,
    onChange,
    onEditAxes,
    onDelete,
    onClose,
    panel,
    lastModule,
  };
};

describe("<ResultsModuleSettings />", () => {
  describe("given a module that is not a compass", () => {
    it("passes the module and what the draft offers to the panel, without compass settings", () => {
      const { module, panel } = setup(BAR_ID);

      expect(panel().module).toBe(module);
      expect(panel().lang).toBe("pl");
      expect(panel().orientationGroups.length).toBeGreaterThan(0);
      expect(panel().axes.map(({ id }) => id)).toEqual(SAMPLE_AXIS_IDS);
      expect(screen.queryByText("Kompas")).toBeNull();
    });

    it("writes every change of the panel to the draft", () => {
      const { panel, lastModule } = setup(BAR_ID);

      act(() => panel().onValueChange("title", { pl: "Ranking" }));
      expect(lastModule()?.values).toEqual([
        { key: "title", value: { pl: "Ranking" } },
      ]);

      act(() => panel().onValueRemove("title"));
      expect(lastModule()?.values).toEqual([]);

      act(() => panel().onOrientationsChange([]));
      expect(lastModule()?.orientationIds).toEqual([]);

      act(() => panel().onAxesChange([SAMPLE_AXIS_IDS[0]]));
      expect(lastModule()?.axisIds).toEqual([SAMPLE_AXIS_IDS[0]]);
    });

    it("opens the axis drawer and closes with the panel", () => {
      const { panel, onEditAxes, onClose } = setup(BAR_ID);

      act(() => panel().onEditAxes());
      act(() => panel().onClose());

      expect(onEditAxes).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the module is deleted", () => {
    it("says so, removes it from the draft and closes its settings", () => {
      const { onChange, onDelete, onClose } = setup(BAR_ID);

      screen.getByRole("button", { name: "Usuń" }).click();

      expect(
        onChange.mock.calls[0][0].resultModules.some(({ id }) => id === BAR_ID),
      ).toBe(false);
      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(onDelete.mock.invocationCallOrder[0]).toBeLessThan(
        onChange.mock.invocationCallOrder[0],
      );
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a compass", () => {
    it("puts the compass settings in the slot of the panel", () => {
      const { lastModule, panel } = setup(NOLAN_ID);

      expect(screen.getByText("Kompas")).toBeDefined();
      expect(captured.compass?.lang).toBe("pl");
      expect(captured.compass?.module.id).toBe(NOLAN_ID);
      expect(captured.compass?.axes).toEqual(panel().axes);

      act(() => captured.compass?.onValueChange("description", { pl: "Opis" }));
      expect(lastModule()?.values).toEqual([
        { key: "description", value: { pl: "Opis" } },
      ]);

      act(() => captured.compass?.onValueRemove("description"));
      expect(lastModule()?.values).toEqual([]);

      act(() => captured.compass?.onAxesChange([SAMPLE_AXIS_IDS[2]]));
      expect(lastModule()?.axisIds).toEqual([SAMPLE_AXIS_IDS[2]]);
    });
  });
});
