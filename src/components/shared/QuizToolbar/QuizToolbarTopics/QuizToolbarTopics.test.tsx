import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizTag } from "@/types/quiz-tags";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarTopics } from "./QuizToolbarTopics";

const ICON = {
  kind: "set" as const,
  id: "fa-scroll" as const,
  color: "#F89D37",
};

const renderTopics = (chosen: QuizTag[] = []) => {
  const onChange = vi.fn();

  renderWithI18n(
    <QuizToolbarTopics
      topics={(["history", "world"] as const).map((value) => ({
        value,
        label: value === "history" ? "Historia" : "Świat",
        icon: ICON,
        isChosen: chosen.includes(value),
      }))}
      onChange={onChange}
    />,
  );

  return onChange;
};

const getPressed = () =>
  within(screen.getByRole("group", { name: "Temat" }))
    .getAllByRole("button", { pressed: true })
    .map((topic) => topic.textContent);

describe("<QuizToolbarTopics />", () => {
  describe("given no chosen topic", () => {
    it("has all quizzes pressed, before the topics", () => {
      renderTopics();

      expect(
        screen.getAllByRole("button").map((topic) => topic.textContent),
      ).toEqual(["Wszystkie", "Historia", "Świat"]);
      expect(getPressed()).toEqual(["Wszystkie"]);
    });
  });

  describe("given two topics chosen in the address", () => {
    it("has both pressed, and a press on one leaves it alone", () => {
      const onChange = renderTopics(["history", "world"]);

      expect(getPressed()).toEqual(["Historia", "Świat"]);

      fireEvent.click(screen.getByRole("button", { name: "Świat" }));

      expect(onChange).toHaveBeenCalledWith(["world"]);
    });
  });

  describe("when another topic is pressed", () => {
    it("replaces the chosen one", () => {
      const onChange = renderTopics(["history"]);

      fireEvent.click(screen.getByRole("button", { name: "Świat" }));

      expect(onChange).toHaveBeenCalledWith(["world"]);
    });
  });

  describe("when the chosen topic or all quizzes is pressed", () => {
    it("takes the topic back", () => {
      const onChange = renderTopics(["history"]);

      fireEvent.click(screen.getByRole("button", { name: "Historia" }));
      fireEvent.click(screen.getByRole("button", { name: "Wszystkie" }));

      expect(onChange.mock.calls).toEqual([[[]], [[]]]);
    });
  });

  describe("given a list whose quizzes have no topic", () => {
    it("shows nothing", () => {
      renderWithI18n(<QuizToolbarTopics topics={[]} onChange={vi.fn()} />);

      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });
});
