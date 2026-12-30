import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import type { Survey } from "@/types/survey";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ResultModuleCanvas } from "./ResultModuleCanvas";
import {
  CANVAS_ISSUES_MISSING_AXES,
  CANVAS_SURVEY,
  CANVAS_SURVEY_HEADER_ONLY,
  CANVAS_SURVEY_MISSING_AXES,
} from "./ResultModuleCanvas.fixtures";
import type { ResultModuleCanvasProps } from "./ResultModuleCanvas.types";

const moduleOf = (type: string) =>
  CANVAS_SURVEY.resultModules.find((module) => module.type === type) ?? {
    id: "",
  };

const renderCanvas = (props: Partial<ResultModuleCanvasProps> = {}) => {
  const handlers = {
    onSelect: vi.fn(),
    onReorder: vi.fn(),
    onTitleChange: vi.fn(),
    onAdd: vi.fn(),
  };

  const view = renderWithI18n(
    <EditorDragAndDrop onDrop={vi.fn()}>
      <ResultModuleCanvas
        survey={CANVAS_SURVEY}
        issues={[]}
        {...handlers}
        {...props}
      />
    </EditorDragAndDrop>,
  );

  return { ...view, ...handlers };
};

const entity = (container: HTMLElement, id: string) =>
  container.querySelector<HTMLElement>(
    `[${EDITOR_ENTITY_ATTRIBUTE}="${id}"]`,
  ) as HTMLElement;

describe("<ResultModuleCanvas />", () => {
  describe("given a quiz with modules", () => {
    it("draws each by the result component, in order, with a grip, its title and a gear", () => {
      renderCanvas();

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Komitet Zielone Miasto",
        }),
      ).toBeTruthy();
      expect(
        screen.getAllByRole("button", { name: /^Przenieś moduł/ }),
      ).toHaveLength(CANVAS_SURVEY.resultModules.length - 1);
      expect(
        screen.getAllByRole("button", { name: /^Ustawienia modułu/ }),
      ).toHaveLength(CANVAS_SURVEY.resultModules.length);
      expect(screen.getByText("Rowerzysta")).toBeTruthy();
    });

    it("edits in place the title of a type that has one", () => {
      const { onTitleChange } = renderCanvas();
      const field = screen.getAllByRole("textbox", { name: "Tytuł modułu" })[0];

      fireEvent.focus(field);
      fireEvent.change(field, { target: { value: "Komitety" } });
      fireEvent.blur(field);

      expect(onTitleChange).toHaveBeenCalledWith(
        moduleOf("horizontal_bar").id,
        "Komitety",
      );
    });
  });

  describe("when a module is set to give each side its own percent", () => {
    it("redraws that module only", () => {
      const quiz = createReadySampleQuiz();
      const id = moduleOf("double_axis").id;
      const getNames = (survey: Survey) => {
        const { container, unmount } = renderCanvas({ survey });
        const names = ["double_axis", "multi_axis"].map((type) =>
          within(entity(container, moduleOf(type).id))
            .getAllByRole("img", { name: /%.*%/ })
            .map((bar) => bar.getAttribute("aria-label")),
        );

        unmount();

        return names;
      };
      const [pair, set] = getNames(toAppSurvey(quiz, "pl"));
      const [separatePair, sameSet] = getNames(
        toAppSurvey(setModuleValue(quiz, id, "axisScale", "separate"), "pl"),
      );

      expect([pair, separatePair]).toEqual([
        ["Silny prezydent: 0%, Głos mieszkańców: 100%"],
        ["Silny prezydent: 0%, Głos mieszkańców: 25%"],
      ]);
      expect(sameSet).toEqual(set);
    });
  });

  describe("when a gear is pressed", () => {
    it("selects the module", () => {
      const { onSelect, container } = renderCanvas();
      const ranking = moduleOf("horizontal_bar").id;

      fireEvent.click(
        within(entity(container, ranking)).getByRole("button", {
          name: /^Ustawienia modułu/,
        }),
      );

      expect(onSelect).toHaveBeenCalledWith(ranking);
    });

    it("outlines the selected module, with its gear filled", () => {
      const ranking = moduleOf("horizontal_bar").id;
      const { container } = renderCanvas({ selectedModuleId: ranking });
      const card = entity(container, ranking);

      expect(
        within(card)
          .getByRole("button", { name: /^Ustawienia modułu/ })
          .getAttribute("aria-expanded"),
      ).toBe("true");
      expect(card.querySelector("section")?.className).toContain("ring-2");
    });

    it("selects the header from its own gear", () => {
      const { onSelect } = renderCanvas();

      fireEvent.click(
        screen.getByRole("button", { name: "Ustawienia modułu: Nagłówek" }),
      );

      expect(onSelect).toHaveBeenCalledWith(moduleOf("header").id);
    });
  });

  describe("given a module that points at nothing yet", () => {
    it("draws it empty, with what it is missing", () => {
      const { container } = renderCanvas({
        survey: CANVAS_SURVEY_MISSING_AXES,
        issues: CANVAS_ISSUES_MISSING_AXES,
      });
      const card = entity(container, moduleOf("multi_axis").id);

      expect(within(card).getByText("Brakuje: wybierz osie")).toBeTruthy();
      expect(within(card).getByText("Brak osi")).toBeTruthy();
    });
  });

  describe("given only the header", () => {
    it("says what to add, with the add button for a phone", () => {
      const { onAdd } = renderCanvas({ survey: CANVAS_SURVEY_HEADER_ONLY });

      expect(screen.getByText("Strona wyniku ma tylko nagłówek")).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: "Dodaj moduł" }));

      expect(onAdd).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no modules at all", () => {
    it("says the result has none yet", () => {
      renderCanvas({ survey: { ...CANVAS_SURVEY, resultModules: [] } });

      expect(
        screen.getByText("Strona wyniku nie ma jeszcze modułów"),
      ).toBeTruthy();
      expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    });
  });

  describe("given a header that 'Do uzupełnienia' lists", () => {
    it("says what it is missing", () => {
      renderCanvas({
        issues: [
          {
            code: "header.orientations",
            tab: "results",
            entityId: moduleOf("header").id,
            blocking: true,
          },
        ],
      });

      expect(screen.getByText("Brakuje: wybierz orientacje")).toBeTruthy();
    });
  });
});
