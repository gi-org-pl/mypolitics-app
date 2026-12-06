import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  createSampleQuiz,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartQuestionPick } from "./StartQuestionPick";

const renderPick = (questionIds: string[] = SAMPLE_QUESTION_IDS) => {
  const onChange = vi.fn();
  const source = createSampleQuiz();

  renderWithI18n(
    <StartQuestionPick
      source={source}
      questionIds={questionIds}
      onChange={onChange}
    />,
  );

  return { onChange, source };
};

const opener = (name: RegExp) => screen.getByRole("button", { name });

describe("<StartQuestionPick />", () => {
  // Athena's Checkbox measures a hidden input with a ResizeObserver, which
  // jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given all the questions picked", () => {
    it("says how many are picked, with the list closed", () => {
      renderPick();

      const button = opener(/^Wybrano 6 z 6 · zmień$/);

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).not.toHaveAttribute("aria-controls");
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given some of the questions picked", () => {
    it("counts only the picked ones", () => {
      renderPick(SAMPLE_QUESTION_IDS.slice(0, 2));

      expect(opener(/^Wybrano 2 z 6 · zmień$/)).toBeInTheDocument();
    });
  });

  describe("when 'zmień' is pressed", () => {
    it("opens the list of the source's questions, ticked as picked", () => {
      renderPick(SAMPLE_QUESTION_IDS.slice(0, 2));

      fireEvent.click(opener(/zmień$/));

      const button = opener(/zwiń$/);
      const list = screen.getByRole("list");

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", list.id);
      expect(screen.getAllByRole("checkbox")).toHaveLength(6);
      expect(screen.getAllByRole("checkbox", { checked: true })).toHaveLength(
        2,
      );
    });

    it("names a question without text 'Pytanie bez treści'", () => {
      renderPick();

      fireEvent.click(opener(/zmień$/));

      expect(
        screen.getByRole("checkbox", { name: "Pytanie bez treści" }),
      ).toBeInTheDocument();
    });

    it("closes the list again with 'zwiń'", () => {
      renderPick();

      fireEvent.click(opener(/zmień$/));
      fireEvent.click(opener(/zwiń$/));

      expect(screen.queryByRole("list")).not.toBeInTheDocument();
      expect(opener(/zmień$/)).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("when a picked question is unticked", () => {
    it("reports the picked ones without it, in the source's order", () => {
      const { onChange, source } = renderPick();
      const [second] = source.questions
        .slice(1, 2)
        .map(({ copies }) => copies.find(({ key }) => key === "text")?.value);

      fireEvent.click(opener(/zmień$/));
      fireEvent.click(screen.getByRole("checkbox", { name: second as string }));

      expect(onChange).toHaveBeenCalledWith(
        SAMPLE_QUESTION_IDS.filter((id) => id !== SAMPLE_QUESTION_IDS[1]),
      );
    });
  });

  describe("when a question not picked is ticked", () => {
    it("reports the picked ones with it, in the source's order", () => {
      const { onChange } = renderPick([
        SAMPLE_QUESTION_IDS[0],
        SAMPLE_QUESTION_IDS[2],
      ]);

      fireEvent.click(opener(/zmień$/));
      fireEvent.click(screen.getAllByRole("checkbox", { checked: false })[0]);

      expect(onChange).toHaveBeenCalledWith(SAMPLE_QUESTION_IDS.slice(0, 3));
    });
  });
});
