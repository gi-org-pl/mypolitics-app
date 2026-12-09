import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerMatching } from "./AnswerMatching";
import {
  MATCHED_ANSWERS,
  MATCHING_GROUPS,
  UNMATCHED_ANSWERS,
} from "./AnswerMatching.fixtures";
import type { AnswerMatchingProps } from "./AnswerMatching.types";

vi.mock("@/utils/editor-dnd/useDropTarget", () => ({
  useDropTarget: () => ({
    setNodeRef: vi.fn(),
    isOver: false,
    isRefused: false,
  }),
}));

const { matchMedia } = window;

const setup = (
  props: Partial<AnswerMatchingProps> = {},
  { isPhone = false } = {},
) => {
  window.matchMedia = vi.fn(() => ({
    matches: isPhone,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;

  const onChange = vi.fn();
  const { container } = renderWithI18n(
    <AnswerMatching
      questionId="q3"
      answers={MATCHED_ANSWERS}
      groups={MATCHING_GROUPS}
      onChange={onChange}
      {...props}
    />,
  );

  return { onChange, blocks: [...container.querySelectorAll("li")] };
};

describe("<AnswerMatching />", () => {
  afterEach(() => {
    window.matchMedia = matchMedia;
  });

  describe("given a question's answers", () => {
    it("shows one block per answer, in order", () => {
      const { blocks } = setup();

      expect(
        blocks.map((block) => block.querySelector("p")?.textContent),
      ).toEqual(MATCHED_ANSWERS.map(({ text }) => text));
    });
  });

  describe("A question is flagged only when none of its answers is matched", () => {
    it("leaves the blocks plain while one answer is matched, the others not", () => {
      const { blocks } = setup({
        answers: UNMATCHED_ANSWERS.map((answer, index) =>
          index === 0 ? MATCHED_ANSWERS[0] : answer,
        ),
      });

      expect(
        blocks.some(({ className }) => className.includes("border-gi-red")),
      ).toBe(false);
      expect(screen.getAllByText("Nie wpływa na wynik")).toHaveLength(3);
    });

    it("gives every block a red edge when no answer is matched", () => {
      const { blocks } = setup({ answers: UNMATCHED_ANSWERS });

      expect(
        blocks.every(({ className }) => className.includes("border-gi-red")),
      ).toBe(true);
    });

    it("flags nothing for a question without answers", () => {
      const { blocks } = setup({ answers: [] });

      expect(blocks).toHaveLength(0);
    });
  });

  describe("when an answer's orientations change", () => {
    it("passes the answer and its whole new list", () => {
      const { onChange } = setup();

      fireEvent.click(
        screen.getAllByRole("button", { name: "Usuń: Śmiałe inwestycje" })[1],
      );

      expect(onChange).toHaveBeenCalledWith("a2", []);
    });
  });

  describe("on a phone", () => {
    it("opens an answer's picker as a sheet", () => {
      setup({}, { isPhone: true });

      fireEvent.click(
        screen.getByRole("button", { name: "Dodaj orientację: Zgadzam się" }),
      );

      expect(screen.getByTestId("orientation-picker-backdrop")).toBeTruthy();
    });
  });
});
