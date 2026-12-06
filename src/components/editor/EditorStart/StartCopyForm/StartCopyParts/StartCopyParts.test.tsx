import { fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createEmptyQuiz,
  createSampleQuiz,
} from "@/utils/quiz-draft/sampleQuiz";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DEFAULT_COPY_PARTS } from "../../EditorStart.constants";
import type { StartCopyChoice } from "../../EditorStart.types";
import { StartCopyParts } from "./StartCopyParts";
import type { StartCopyPartsProps } from "./StartCopyParts.types";

const createChoice = (source = createSampleQuiz()): StartCopyChoice => ({
  parts: DEFAULT_COPY_PARTS,
  questionIds: source.questions.map(({ id }) => id),
});

const renderParts = (props: Partial<StartCopyPartsProps> = {}) => {
  const handlers = { onTogglePart: vi.fn(), onPickQuestions: vi.fn() };
  const source = props.source ?? createSampleQuiz();

  renderWithI18n(
    <StartCopyParts
      source={source}
      choice={createChoice(source)}
      {...handlers}
      {...props}
    />,
  );

  return { ...handlers, source };
};

describe("<StartCopyParts />", () => {
  // Athena's Checkbox measures a hidden input with a ResizeObserver, which
  // jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a source", () => {
    it("is the group 'Co skopiować?' with a tick per part and how many the source has", () => {
      const { source } = renderParts();

      expect(
        screen.getByRole("group", { name: "Co skopiować?" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("checkbox", {
          name: /^(Pytania|Kategorie|Orientacje|Osie|Moduły|Opis)/,
        }),
      ).toHaveLength(6);
      expect(
        screen.getByRole("checkbox", {
          name: `Pytania${source.questions.length}`,
        }),
      ).toBeChecked();
      expect(
        screen.getByRole("checkbox", {
          name: `Kategorie z wagami${source.categories.length}`,
        }),
      ).toBeChecked();
      expect(
        screen.getByRole("checkbox", {
          name: `Orientacje z typami${source.orientations.length}`,
        }),
      ).toBeChecked();
      expect(
        screen.getByRole("checkbox", { name: `Osie${source.axes.length}` }),
      ).toBeChecked();
      expect(
        screen.getByRole("checkbox", {
          name: `Moduły wyników${source.resultModules.length}`,
        }),
      ).toBeChecked();
    });

    it("leaves the description unticked by default, with no count", () => {
      renderParts();

      expect(
        screen.getByRole("checkbox", { name: "Opis, baner i logo" }),
      ).not.toBeChecked();
    });
  });

  describe("given questions ticked", () => {
    it("shows the line that picks them", () => {
      renderParts();

      expect(
        screen.getByRole("button", { name: /^Wybrano 6 z 6/ }),
      ).toBeInTheDocument();
    });

    it("passes picks on", () => {
      const { onPickQuestions, source } = renderParts();

      fireEvent.click(screen.getByRole("button", { name: /zmień$/ }));
      fireEvent.click(
        within(screen.getByRole("list")).getAllByRole("checkbox")[0],
      );

      expect(onPickQuestions).toHaveBeenCalledTimes(1);
      expect(onPickQuestions.mock.calls[0][0]).toHaveLength(
        source.questions.length - 1,
      );
    });
  });

  describe("given questions unticked", () => {
    it("hides the line that picks them", () => {
      const source = createSampleQuiz();

      renderParts({
        source,
        choice: {
          parts: new Set(["categories"]),
          questionIds: source.questions.map(({ id }) => id),
        },
      });

      expect(
        screen.queryByRole("button", { name: /^Wybrano/ }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("checkbox", { name: /^Pytania/ }),
      ).not.toBeChecked();
    });
  });

  describe("given a source with no questions", () => {
    it("shows no line that picks them", () => {
      renderParts({ source: createEmptyQuiz() });

      expect(
        screen.queryByRole("button", { name: /^Wybrano/ }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("checkbox", { name: "Pytania0" })).toBeChecked();
    });
  });

  describe("when a part is pressed", () => {
    it("toggles that part", () => {
      const { onTogglePart } = renderParts();

      fireEvent.click(
        screen.getByRole("checkbox", { name: "Opis, baner i logo" }),
      );
      fireEvent.click(screen.getByRole("checkbox", { name: /^Osie/ }));

      expect(onTogglePart.mock.calls).toEqual([["description"], ["axes"]]);
    });
  });
});
