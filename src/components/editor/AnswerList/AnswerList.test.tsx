import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerList } from "./AnswerList";
import { CUSTOM_ANSWERS, SCALE_ANSWERS } from "./AnswerList.fixtures";
import type { AnswerListItem, AnswerListProps } from "./AnswerList.types";

const handlers = () => ({
  onTextChange: vi.fn(),
  onStepChange: vi.fn(),
  onWeightChange: vi.fn(),
  onReorder: vi.fn(),
  onAdd: vi.fn(),
  onAddScale: vi.fn(),
});

const renderList = (
  answers: readonly AnswerListItem[],
  props: Partial<AnswerListProps> = {},
) => {
  const callbacks = { ...handlers(), ...props };
  const view = renderWithI18n(
    <EditorDragAndDrop onDrop={vi.fn()}>
      <AnswerList questionId="q1" answers={answers} {...callbacks} />
    </EditorDragAndDrop>,
  );
  const rerender = (next: readonly AnswerListItem[]) =>
    view.rerender(
      <I18nProvider i18n={i18n}>
        <EditorDragAndDrop onDrop={vi.fn()}>
          <AnswerList questionId="q1" answers={next} {...callbacks} />
        </EditorDragAndDrop>
      </I18nProvider>,
    );

  return { ...callbacks, rerender };
};

const texts = () =>
  screen
    .getAllByRole("textbox", { name: "Treść odpowiedzi" })
    .map((field) => (field as HTMLTextAreaElement).value);

describe("<AnswerList />", () => {
  describe("given the four steps of the scale", () => {
    it("shows one row per answer in order, each with its grip, and no scale action", () => {
      renderList(SCALE_ANSWERS);

      expect(texts()).toEqual([
        "Zdecydowanie się zgadzam",
        "Zgadzam się",
        "Nie zgadzam się",
        "Zdecydowanie się nie zgadzam",
      ]);
      expect(
        screen.getByRole("button", { name: "Przeciągnij: Zgadzam się" }),
      ).toBeTruthy();
      expect(
        screen.queryByRole("button", {
          name: "Dodaj skalę zgadzam się / nie zgadzam",
        }),
      ).toBeNull();
    });
  });

  describe("given custom answers", () => {
    it("offers the scale action and names a blank answer's grip", () => {
      const { onAddScale } = renderList(CUSTOM_ANSWERS);

      expect(
        screen.getByRole("button", {
          name: "Przeciągnij: Odpowiedź bez treści",
        }),
      ).toBeTruthy();
      fireEvent.click(
        screen.getByRole("button", {
          name: "Dodaj skalę zgadzam się / nie zgadzam",
        }),
      );

      expect(onAddScale).toHaveBeenCalledTimes(1);
    });
  });

  describe("when an answer is changed", () => {
    it("hands on the text, the step and the weight with the answer's id", () => {
      const { onTextChange, onStepChange, onWeightChange } =
        renderList(SCALE_ANSWERS);
      const row = screen.getAllByRole("listitem")[1];

      fireEvent.change(within(row).getByRole("textbox"), {
        target: { value: "Raczej się zgadzam" },
      });
      fireEvent.click(
        within(row).getByRole("button", {
          name: "Stopień odpowiedzi: Zgadzam się",
        }),
      );
      fireEvent.click(
        screen.getByRole("menuitemradio", { name: "Własna odpowiedź" }),
      );
      fireEvent.click(
        within(row).getByRole("button", { name: "Waga odpowiedzi: ×1" }),
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "×3" }));

      expect(onTextChange).toHaveBeenCalledWith("a2", "Raczej się zgadzam");
      expect(onStepChange).toHaveBeenCalledWith("a2", null);
      expect(onWeightChange).toHaveBeenCalledWith("a2", 3);
      expect(row.getAttribute("data-answer-id")).toBe("a2");
    });
  });

  describe("given two answers with the same step", () => {
    it("flags the second one", () => {
      renderList([
        SCALE_ANSWERS[1],
        { ...SCALE_ANSWERS[1], id: "a5", text: "Raczej się zgadzam" },
      ]);

      const rows = screen.getAllByRole("listitem");

      expect(rows[0].textContent).not.toContain("Ten sam stopień");
      expect(
        within(rows[1]).getByText("Ten sam stopień skali co odpowiedź wyżej"),
      ).toBeTruthy();
    });
  });

  describe("given more answers than the soft limit", () => {
    it("warns above the outline answer", () => {
      renderList(
        Array.from({ length: 13 }, (_, index) => ({
          id: `l${index}`,
          text: `Odpowiedź ${index + 1}`,
          step: null,
          weight: 1,
        })),
      );

      expect(
        screen.getByText("Pytanie ma bardzo dużo odpowiedzi"),
      ).toBeTruthy();
    });

    it("does not warn at the limit", () => {
      renderList(SCALE_ANSWERS);

      expect(
        screen.queryByText("Pytanie ma bardzo dużo odpowiedzi"),
      ).toBeNull();
    });
  });

  describe("when something is typed into the outline answer", () => {
    it("adds a custom answer with it and moves the typing there", () => {
      const { onAdd, rerender } = renderList(SCALE_ANSWERS.slice(0, 1));

      fireEvent.change(screen.getByPlaceholderText("Dodaj odpowiedź"), {
        target: { value: "R" },
      });
      expect(onAdd).toHaveBeenCalledWith("R");

      act(() =>
        rerender([
          SCALE_ANSWERS[0],
          { id: "n1", text: "R", step: null, weight: 1 },
        ]),
      );

      expect(document.activeElement).toBe(screen.getAllByRole("textbox")[1]);
    });
  });

  describe("given no answers", () => {
    it("shows the outline answer and the scale action only", () => {
      renderList([]);

      expect(screen.queryAllByRole("listitem")).toHaveLength(0);
      expect(screen.getByPlaceholderText("Dodaj odpowiedź")).toBeTruthy();
      expect(
        screen.getByRole("button", {
          name: "Dodaj skalę zgadzam się / nie zgadzam",
        }),
      ).toBeTruthy();
    });
  });
});
