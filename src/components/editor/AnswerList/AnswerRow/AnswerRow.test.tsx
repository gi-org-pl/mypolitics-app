import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { AnswerListItem } from "../AnswerList.types";
import { AnswerRow } from "./AnswerRow";
import type { AnswerRowProps } from "./AnswerRow.types";

const controls = (isDragging = false): AnswerRowProps["controls"] => ({
  setNodeRef: vi.fn(),
  style: {},
  handleProps: { ref: vi.fn(), "aria-label": "Przeciągnij: Zgadzam się" },
  isDragging,
});

const renderRow = (
  answer: Partial<AnswerListItem> = {},
  props: Partial<AnswerRowProps> = {},
) => {
  const callbacks = {
    onTextChange: vi.fn(),
    onStepChange: vi.fn(),
    onWeightChange: vi.fn(),
  };

  renderWithI18n(
    <ul>
      <AnswerRow
        answer={{
          id: "a1",
          text: "Zgadzam się",
          step: "agree",
          weight: 1,
          ...answer,
        }}
        controls={controls()}
        isRepeatedStep={false}
        {...callbacks}
        {...props}
      />
    </ul>,
  );

  return callbacks;
};

const text = () =>
  screen.getByRole("textbox", {
    name: "Treść odpowiedzi",
  }) as HTMLTextAreaElement;

describe("<AnswerRow />", () => {
  describe("given an answer", () => {
    it("shows the grip, the step, the text and the weight", () => {
      renderRow();

      expect(
        screen.getByRole("button", { name: "Przeciągnij: Zgadzam się" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Stopień odpowiedzi: Zgadzam się" }),
      ).toBeTruthy();
      expect(text().value).toBe("Zgadzam się");
      expect(text().getAttribute("aria-invalid")).toBe("false");
      expect(
        screen.getByRole("button", { name: "Waga odpowiedzi: ×1" }),
      ).toBeTruthy();
    });
  });

  describe("when the text is typed", () => {
    it("hands it on, and Enter adds no new line", () => {
      const { onTextChange } = renderRow();

      fireEvent.change(text(), { target: { value: "Raczej tak" } });
      expect(onTextChange).toHaveBeenCalledWith("Raczej tak");

      const enter = fireEvent.keyDown(text(), { key: "Enter" });
      const letter = fireEvent.keyDown(text(), { key: "a" });

      expect(enter).toBe(false);
      expect(letter).toBe(true);
    });
  });

  describe("given an answer without text", () => {
    it("is outlined in red and marked invalid, with the prompt in the field", () => {
      renderRow({ text: "  " });

      expect(text().getAttribute("aria-invalid")).toBe("true");
      expect(text().getAttribute("placeholder")).toBe("Wpisz treść odpowiedzi");
      expect(text().parentElement?.className).toContain("border-gi-red");
    });
  });

  describe("given an answer whose step repeats one above", () => {
    it("says so under the box", () => {
      renderRow({}, { isRepeatedStep: true });

      expect(
        screen.getByText("Ten sam stopień skali co odpowiedź wyżej"),
      ).toBeTruthy();
    });
  });

  describe("when the step or the weight is picked", () => {
    it("hands them on", () => {
      const { onStepChange, onWeightChange } = renderRow();

      fireEvent.click(
        screen.getByRole("button", { name: "Stopień odpowiedzi: Zgadzam się" }),
      );
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Nie zgadzam się" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Waga odpowiedzi: ×1" }),
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "×2" }));

      expect(onStepChange).toHaveBeenCalledWith("disagree");
      expect(onWeightChange).toHaveBeenCalledWith(2);
    });
  });

  describe("while it is dragged", () => {
    it("is dimmed in its place", () => {
      renderWithI18n(
        <ul>
          <AnswerRow
            answer={{ id: "a1", text: "Tak", step: null, weight: 1 }}
            controls={controls(true)}
            isRepeatedStep={false}
            onTextChange={vi.fn()}
            onStepChange={vi.fn()}
            onWeightChange={vi.fn()}
          />
        </ul>,
      );

      expect(screen.getByRole("listitem").className).toContain("opacity-40");
    });
  });
});
