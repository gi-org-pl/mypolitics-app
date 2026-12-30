import { act, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AddModuleMenuProps } from "@/components/editor/AddModuleMenu/AddModuleMenu.types";
import type { AxisDrawerProps } from "@/components/editor/AxisDrawer/AxisDrawer.types";
import type { EditorDragAndDropProps } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop.types";
import type { ResultModuleCanvasProps } from "@/components/editor/ResultModuleCanvas/ResultModuleCanvas.types";
import type { QuizDraft } from "@/types/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import {
  createReadySampleQuiz,
  SAMPLE_MODULE_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorResultsTab } from "./EditorResultsTab";
import type { ResultsModuleSettingsProps } from "./ResultsModuleSettings/ResultsModuleSettings.types";

const isPhone = vi.hoisted(() => ({ current: false }));
const captured = vi.hoisted(() => ({
  layer: undefined as EditorDragAndDropProps | undefined,
  canvas: undefined as ResultModuleCanvasProps | undefined,
  menu: undefined as AddModuleMenuProps | undefined,
  settings: undefined as ResultsModuleSettingsProps | undefined,
  drawer: undefined as AxisDrawerProps | undefined,
}));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));
vi.mock("@/components/editor/EditorDragAndDrop/EditorDragAndDrop", () => ({
  EditorDragAndDrop: (props: EditorDragAndDropProps) => {
    captured.layer = props;
    return props.children;
  },
}));
vi.mock("@/components/editor/ResultModuleCanvas/ResultModuleCanvas", () => ({
  ResultModuleCanvas: (props: ResultModuleCanvasProps) => {
    captured.canvas = props;
    return (
      <div data-testid="canvas">
        <button
          type="button"
          onClick={() => props.onSelect(SAMPLE_MODULE_IDS[5])}
        >
          Ustawienia kompasu
        </button>
        <button type="button" onClick={props.onAdd}>
          Dodaj moduł
        </button>
        {props.survey.resultModules.map(({ id }) => (
          <p key={id} data-testid={id} data-editor-entity={id} />
        ))}
      </div>
    );
  },
}));
vi.mock("@/components/editor/AddModuleMenu/AddModuleMenu", () => ({
  AddModuleMenu: (props: AddModuleMenuProps) => {
    captured.menu = props;
    return <aside data-testid="add-panel" />;
  },
}));
vi.mock("./ResultsModuleSettings/ResultsModuleSettings", () => ({
  ResultsModuleSettings: (props: ResultsModuleSettingsProps) => {
    const { apply } = useEditorDraft();

    captured.settings = props;
    return (
      <aside data-testid="settings">
        <button type="button" onClick={props.onEditAxes}>
          Edytuj osie
        </button>
        <button type="button" onClick={props.onClose}>
          Zamknij
        </button>
        <button
          type="button"
          onClick={() => {
            props.onDelete();
            apply((draft) =>
              removeListItem(draft, "resultModules", props.module.id),
            );
            props.onClose();
          }}
        >
          Usuń
        </button>
      </aside>
    );
  },
}));
vi.mock("@/components/editor/AxisDrawer/AxisDrawer", () => ({
  AxisDrawer: (props: AxisDrawerProps) => {
    captured.drawer = props;
    return <aside data-testid="drawer" />;
  },
}));

const setup = (draft: QuizDraft = createReadySampleQuiz()) => {
  captured.menu = undefined;
  captured.settings = undefined;
  captured.drawer = undefined;

  return renderWithI18n(
    <EditorDraftScene draft={draft}>
      <EditorResultsTab />
    </EditorDraftScene>,
  );
};

const press = (name: string) =>
  act(() => screen.getByRole("button", { name }).click());

describe("<EditorResultsTab />", () => {
  beforeEach(() => {
    isPhone.current = false;
  });

  describe("given a draft on a computer", () => {
    it("Matches the Wyniki frames on a computer and a phone", () => {
      isPhone.current = false;
      const computer = setup();

      const frame = screen.getByTestId("canvas").parentElement;

      expect(frame?.className).toContain("md:grid-cols-[minmax(0,1fr)_23rem]");
      expect(
        [...(frame?.children ?? [])].map((each) =>
          each.getAttribute("data-testid"),
        ),
      ).toEqual(["canvas", "add-panel"]);
      expect(frame?.hasAttribute("inert")).toBe(false);
      expect(captured.menu?.isSheetOpen).toBe(false);
      expect(captured.menu?.hasHeader).toBe(true);
      expect(screen.queryByTestId("settings")).toBeNull();

      computer.unmount();
      // a phone: the add panel is a sheet, opened only by the canvas's button
      isPhone.current = true;
      setup();
      expect(captured.menu?.isSheetOpen).toBe(false);

      press("Dodaj moduł");
      expect(captured.menu?.isSheetOpen).toBe(true);

      act(() => captured.menu?.onClose());
      expect(captured.menu?.isSheetOpen).toBe(false);
      isPhone.current = false;
    });

    it("sheet stays closed on a computer even after the canvas asks to add", () => {
      setup();

      press("Dodaj moduł");

      expect(captured.menu?.isSheetOpen).toBe(false);
    });

    it("hands the canvas the survey and the missing things of the results tab", () => {
      setup();

      expect(captured.canvas?.survey).toBeDefined();
      expect(captured.canvas?.issues).toEqual([]);
      expect(captured.canvas?.selectedModuleId).toBeUndefined();
    });

    it("adds a module of the picked type and opens its settings", () => {
      setup();

      act(() => captured.menu?.onAdd("traits"));

      expect(screen.queryByTestId("add-panel")).toBeNull();
      expect(captured.settings?.module.type).toBe("traits");
      expect(captured.canvas?.selectedModuleId).toBe(
        captured.settings?.module.id,
      );
    });
  });

  describe("when a gear is pressed", () => {
    it("replaces the add panel with the settings of that module", () => {
      setup();

      press("Ustawienia kompasu");

      expect(screen.queryByTestId("add-panel")).toBeNull();
      expect(screen.getByTestId("settings")).toBeDefined();
      expect(captured.settings?.module.id).toBe(SAMPLE_MODULE_IDS[5]);
      expect(captured.canvas?.selectedModuleId).toBe(SAMPLE_MODULE_IDS[5]);
    });

    it("brings the add panel back when the settings are closed", () => {
      setup();

      press("Ustawienia kompasu");
      press("Zamknij");

      expect(screen.getByTestId("add-panel")).toBeDefined();
      expect(screen.queryByTestId("settings")).toBeNull();
    });
  });

  describe("when the axis buttons are pressed", () => {
    it("opens the axis drawer with the axes of the module and closes it", () => {
      setup();

      expect(screen.queryByTestId("drawer")).toBeNull();

      press("Ustawienia kompasu");
      press("Edytuj osie");

      expect(screen.getByTestId("drawer")).toBeDefined();
      expect(captured.drawer?.axisIds).toEqual(
        captured.settings?.module.axisIds,
      );
      expect(captured.drawer?.axisIds.length).toBeGreaterThan(0);

      act(() => captured.drawer?.onClose());

      expect(screen.queryByTestId("drawer")).toBeNull();
    });
  });

  describe("when the modules are dragged", () => {
    it("takes a drop from the layer", () => {
      setup();

      expect(captured.layer?.onDrop).toBeTypeOf("function");
      expect(() =>
        act(() =>
          captured.layer?.onDrop({
            type: "reorder",
            listId: "modules:start",
            activeId: SAMPLE_MODULE_IDS[1],
            overId: SAMPLE_MODULE_IDS[2],
          }),
        ),
      ).not.toThrow();
    });
  });

  describe("given a quiz that is not a draft", () => {
    it("is inert, over the whole width, and has no add panel", () => {
      setup({ ...createReadySampleQuiz(), status: "in_review" });

      const frame = screen.getByTestId("canvas").parentElement;

      expect(frame?.hasAttribute("inert")).toBe(true);
      expect(frame).toHaveAttribute("data-read-only");
      expect(frame?.className).not.toContain("23rem");
      expect(screen.queryByTestId("add-panel")).toBeNull();
      expect(screen.queryByTestId("settings")).toBeNull();
    });
  });

  describe("when the open module is deleted", () => {
    it("moves the focus to the module that took its place", () => {
      setup();

      press("Ustawienia kompasu");
      press("Usuń");

      expect(screen.queryByTestId("settings")).toBeNull();
      expect(screen.getByTestId(SAMPLE_MODULE_IDS[6])).toHaveFocus();
    });
  });
});
