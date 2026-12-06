import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionCardBody } from "./QuestionCardBody";
import type { QuestionCardBodyProps } from "./QuestionCardBody.types";

const setup = (props: Partial<QuestionCardBodyProps> = {}) => {
  const handlers = {
    renderPanel: vi.fn((panel: string) => <p>Panel: {panel}</p>),
    onTabChange: vi.fn(),
    onExplanationChange: vi.fn(),
  };

  renderWithI18n(
    <QuestionCardBody
      id="body-1"
      questionId="q1"
      number={3}
      tab="answers"
      explanation="Bo tak."
      isReadOnly={false}
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

describe("<QuestionCardBody />", () => {
  describe("given the open sub-tab", () => {
    it("lists Odpowiedzi, Dopasowanie and Opis in a tab list named after the question", () => {
      setup();

      const tabs = screen.getAllByRole("tab");

      expect(
        screen.getByRole("tablist", { name: "Części pytania 3" }),
      ).toBeVisible();
      expect(tabs.map((tab) => tab.textContent)).toEqual([
        "Odpowiedzi",
        "Dopasowanie",
        "Opis",
      ]);
      expect(tabs.map((tab) => tab.id)).toEqual([
        "tab-q1-answers",
        "tab-q1-matching",
        "tab-q1-explanation",
      ]);
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");
    });

    it("carries the id the card points at", () => {
      setup();

      expect(document.getElementById("body-1")).not.toBeNull();
    });
  });

  describe("given the answers tab", () => {
    it("renders its panel through renderPanel, named by its tab", () => {
      const { renderPanel } = setup({ tab: "answers" });

      const panel = screen.getByRole("tabpanel");

      expect(renderPanel).toHaveBeenCalledWith("answers");
      expect(panel).toHaveAttribute("id", "panel-q1-answers");
      expect(panel).toHaveAttribute("aria-labelledby", "tab-q1-answers");
      expect(screen.getByText("Panel: answers")).toBeVisible();
    });
  });

  describe("given the matching tab", () => {
    it("renders the matching panel", () => {
      const { renderPanel } = setup({ tab: "matching" });

      expect(renderPanel).toHaveBeenCalledWith("matching");
      expect(screen.getByText("Panel: matching")).toBeVisible();
      expect(screen.getByRole("tabpanel")).toHaveAttribute(
        "id",
        "panel-q1-matching",
      );
    });
  });

  describe("given the explanation tab", () => {
    it("shows the explanation field instead of a rendered panel", () => {
      const { renderPanel } = setup({ tab: "explanation" });

      expect(renderPanel).not.toHaveBeenCalled();
      expect(
        screen.getByLabelText("Wyjaśnienie pod pytaniem (opcjonalnie)"),
      ).toHaveValue("Bo tak.");
    });

    it("reports what is typed into it", () => {
      const { onExplanationChange } = setup({ tab: "explanation" });

      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Inaczej" },
      });

      expect(onExplanationChange).toHaveBeenCalledWith("Inaczej");
    });
  });

  describe("when another tab is pressed", () => {
    it("reports its key without the question's id", () => {
      const { onTabChange } = setup();

      fireEvent.click(screen.getByRole("tab", { name: "Dopasowanie" }));
      fireEvent.click(screen.getByRole("tab", { name: "Opis" }));

      expect(onTabChange).toHaveBeenNthCalledWith(1, "matching");
      expect(onTabChange).toHaveBeenNthCalledWith(2, "explanation");
    });
  });

  describe("given a read-only card", () => {
    it("makes the panel inert", () => {
      setup({ isReadOnly: true });

      expect(screen.getByRole("tabpanel", { hidden: true })).toHaveAttribute(
        "inert",
      );
    });
  });

  describe("given an editable card", () => {
    it("leaves the panel active", () => {
      setup();

      expect(screen.getByRole("tabpanel")).not.toHaveAttribute("inert");
    });
  });
});
