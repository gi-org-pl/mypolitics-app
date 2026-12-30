import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { QUIZ_SPECIAL_TAGS } from "@/constants/quiz-tags";
import type { AdminSurvey } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { AdminSpecialTag } from "../../AdminQuizTags.types";
import { AdminQuizSpecialTagRow } from "./AdminQuizSpecialTagRow";

const HERO: AdminSpecialTag = {
  value: "hero",
  ...QUIZ_SPECIAL_TAGS.hero,
  isOn: false,
  isDisabled: false,
};

// A fictional published quiz tagged hero.
const IDENTITY: AdminSurvey = {
  id: "quiz-identity",
  title: "Quiz Tożsamościowy",
  status: "PUBLISHED",
};

const renderRow = (
  specialTag: AdminSpecialTag = HERO,
  others: AdminSurvey[] = [],
) => {
  const onToggle = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <ul>
        <AdminQuizSpecialTagRow
          specialTag={specialTag}
          others={others}
          onToggle={onToggle}
        />
      </ul>
    </MemoryRouter>,
  );

  return {
    onToggle,
    toggle: screen.getByRole("switch", { name: "Główny quiz" }),
  };
};

describe("<AdminQuizSpecialTagRow />", () => {
  describe("given a special tag the quiz does not have", () => {
    it("is a switch named by the tag, off, that passes a press on", () => {
      const { onToggle, toggle } = renderRow();

      expect(toggle).not.toBeChecked();
      expect(screen.queryByRole("paragraph")).toBeNull();

      fireEvent.click(toggle);

      expect(onToggle).toHaveBeenCalledOnce();
    });

    it("answers the pointer on its name, and a press on it", () => {
      const { onToggle } = renderRow();
      const name = screen.getByText("Główny quiz");

      expect(name).toHaveClass("cursor-pointer");
      expect(screen.getByRole("listitem")).toHaveClass(
        "has-[label:hover]:bg-gi-ash",
      );

      fireEvent.click(name);

      expect(onToggle).toHaveBeenCalledOnce();
    });
  });

  describe("given a tag that cannot be set now", () => {
    it("does not react", () => {
      const { toggle } = renderRow({ ...HERO, isDisabled: true });

      expect(toggle).toBeDisabled();
      expect(screen.getByText("Główny quiz")).not.toHaveClass("cursor-pointer");
      expect(screen.getByRole("listitem")).not.toHaveClass(
        "has-[label:hover]:bg-gi-ash",
      );
    });
  });

  describe("given another quiz that is the hero", () => {
    it("links to it as the hero of now", () => {
      const { toggle } = renderRow(HERO, [IDENTITY]);

      expect(toggle).toHaveAccessibleDescription(
        "Głównym quizem jest teraz Quiz Tożsamościowy.",
      );
      expect(
        screen.getByRole("link", { name: "Quiz Tożsamościowy" }),
      ).toHaveAttribute("href", "/admin/quizzes/quiz-identity");
    });

    it("says that the home page shows one once this quiz is the hero too", () => {
      const { toggle } = renderRow({ ...HERO, isOn: true }, [IDENTITY]);

      expect(toggle).toBeChecked();
      expect(toggle).toHaveAccessibleDescription(
        "Głównym quizem jest też Quiz Tożsamościowy. Strona główna pokaże tylko jeden.",
      );
    });
  });
});
