import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizDeleteModal } from "./MyQuizDeleteModal";

describe("<MyQuizDeleteModal />", () => {
  describe("given a draft to delete", () => {
    it("asks about it by its title, with what goes with it and the slider", () => {
      renderWithI18n(
        <MyQuizDeleteModal
          quiz={createMyQuiz({
            title: "Szkoła marzeń",
            questionCount: 12,
            orientationCount: 4,
          })}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("dialog", { name: "Usunąć quiz „Szkoła marzeń”?" }),
      ).toBeVisible();
      expect(
        screen.getByText(
          "12 pytań i 4 wyniki zostaną usunięte z tego urządzenia.",
        ),
      ).toBeVisible();
      expect(
        screen.getByRole("slider", { name: "Przesuń, aby usunąć" }),
      ).toBeVisible();
    });
  });

  describe("given a draft without a title or counts", () => {
    it("names it as the list does", () => {
      renderWithI18n(
        <MyQuizDeleteModal
          quiz={createMyQuiz({ title: undefined })}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("dialog", { name: "Usunąć quiz „Bez tytułu”?" }),
      ).toBeVisible();
      expect(
        screen.getByText("Szkic zostanie usunięty z tego urządzenia."),
      ).toBeVisible();
    });
  });

  describe("given a draft whose account keeps a copy", () => {
    it.each([
      [false, true],
      [true, false],
    ])("names the copy unless signed out (%s)", (isSignedOut, isNamed) => {
      renderWithI18n(
        <MyQuizDeleteModal
          quiz={createMyQuiz({ title: "Miasto", hasAccountCopy: true })}
          isSignedOut={isSignedOut}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(
        screen.queryByText(/Zniknie też kopia na Twoim koncie/) !== null,
      ).toBe(isNamed);
    });
  });

  describe("given a draft of the account", () => {
    it("says it leaves the account for good", () => {
      renderWithI18n(
        <MyQuizDeleteModal
          quiz={createMyQuiz({ source: "account", title: "Miasto" })}
          onConfirm={vi.fn()}
          onCancel={vi.fn()}
        />,
      );

      expect(
        screen.getByText(
          "Quiz zostanie usunięty z Twojego konta. Tego nie da się cofnąć.",
        ),
      ).toBeVisible();
    });
  });

  describe("given no draft", () => {
    it("is closed", () => {
      renderWithI18n(
        <MyQuizDeleteModal onConfirm={vi.fn()} onCancel={vi.fn()} />,
      );

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
