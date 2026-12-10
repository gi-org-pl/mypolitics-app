import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { DRAFT_ID } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PreviewHeader } from "./PreviewHeader";
import type { PreviewHeaderProps } from "./PreviewHeader.types";

const renderHeader = (props: Partial<PreviewHeaderProps> = {}) => {
  const onRestart = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <PreviewHeader
        title="Jakie miasto chcesz?"
        draftId={DRAFT_ID}
        tab="questions"
        onRestart={onRestart}
        {...props}
      />
    </MemoryRouter>,
  );

  return { onRestart };
};

describe("<PreviewHeader />", () => {
  describe("given a quiz with a title", () => {
    it("names the page with the title and says the quiz is not published", () => {
      renderHeader();

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "Jakie miasto chcesz?",
      );
      expect(screen.getByText("Nieopublikowany")).toBeVisible();
      expect(
        screen.getByText(
          "Tak zobaczy go uczestnik. Odpowiedzi nie są zapisywane.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz without a title", () => {
    it.each([undefined, "", "   "])(
      "falls back to the untitled name for %j",
      (title) => {
        renderHeader({ title });

        expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
          "Bez tytułu",
        );
      },
    );
  });

  describe("when the restart button is pressed", () => {
    it("restarts the run", () => {
      const { onRestart } = renderHeader();

      fireEvent.click(screen.getByRole("button", { name: "Od początku" }));

      expect(onRestart).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the tab the run was opened from", () => {
    it("leads the way back to that tab", () => {
      renderHeader({ tab: "results" });

      expect(
        screen.getByRole("link", { name: "Wróć do edycji" }),
      ).toHaveAttribute("href", `/editor/${DRAFT_ID}?tab=results`);
    });
  });
});
