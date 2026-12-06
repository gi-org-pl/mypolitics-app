import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz, MyQuizLayout } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizItem } from "./MyQuizItem";

const RETURNED = createMyQuiz({
  id: "a1",
  source: "account",
  status: "returned",
  title: "Miasto",
  reviewNote: "Pytanie 4 podpowiada odpowiedź.",
});

const render = (quiz: MyQuiz, layout: MyQuizLayout = "card") => {
  const onCopy = vi.fn();
  const loadPreview = vi.fn().mockResolvedValue({
    colors: [],
    orientations: [],
    questionCount: 7,
  });

  renderWithI18n(
    <MemoryRouter>
      <MyQuizItem
        quiz={quiz}
        layout={layout}
        loadPreview={loadPreview}
        onCopy={onCopy}
      />
    </MemoryRouter>,
  );

  return { onCopy, loadPreview };
};

describe("<MyQuizItem />", () => {
  describe("given a quiz on a computer", () => {
    it("is its card, with the preview it reads", async () => {
      const quiz = createMyQuiz({ id: "d1", title: "Szkoła" });
      const { loadPreview } = render(quiz);

      expect(screen.getByRole("link", { name: "Szkoła" })).toHaveAttribute(
        "href",
        "/editor/d1",
      );
      expect(loadPreview).toHaveBeenCalledWith(quiz);
      await waitFor(() =>
        expect(screen.getByText("7 pytań")).toBeInTheDocument(),
      );
    });
  });

  describe("given a quiz on a phone", () => {
    it("is its row", () => {
      render(createMyQuiz({ title: "Szkoła" }), "row");

      expect(
        screen.getByRole("img", { name: "Na tym urządzeniu" }),
      ).toBeVisible();
    });
  });

  describe.each([
    "card",
    "row",
  ] as const)("given a returned quiz of the account (%s)", (layout) => {
    it("carries the note, and both the title and 'Popraw' copy it", () => {
      const { onCopy } = render(RETURNED, layout);

      expect(screen.getByText("Pytanie 4 podpowiada odpowiedź.")).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "Popraw: Miasto" }));
      fireEvent.click(screen.getByRole("button", { name: "Miasto" }));

      expect(onCopy).toHaveBeenNthCalledWith(1, "a1");
      expect(onCopy).toHaveBeenNthCalledWith(2, "a1");
    });
  });

  describe("given a quiz without a note", () => {
    it("has no note", () => {
      render(createMyQuiz({ source: "account", status: "draft" }));

      expect(screen.queryByText("Uwagi ze sprawdzenia")).toBeNull();
    });
  });
});
