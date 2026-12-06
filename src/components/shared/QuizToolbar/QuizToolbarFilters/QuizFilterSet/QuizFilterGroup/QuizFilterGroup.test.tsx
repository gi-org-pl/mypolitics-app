import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFilterGroup } from "./QuizFilterGroup";

const OPTIONS = [
  { value: "short", label: "do 10 min", count: 6, isChosen: true },
  { value: "long", label: "20+ min", count: 2, isChosen: false },
];

describe("<QuizFilterGroup />", () => {
  describe("given options", () => {
    it("is a group named by its heading with a chip per option", () => {
      renderWithI18n(
        <QuizFilterGroup
          heading="Ile masz czasu"
          options={OPTIONS}
          onToggle={vi.fn()}
        />,
      );

      const group = screen.getByRole("group", { name: "Ile masz czasu" });

      expect(
        screen.getByRole("heading", { level: 3, name: "Ile masz czasu" }),
      ).toBeInTheDocument();
      expect(
        Array.from(group.querySelectorAll("button")).map((chip) =>
          chip.getAttribute("aria-pressed"),
        ),
      ).toEqual(["true", "false"]);
    });
  });

  describe("when a chip is pressed", () => {
    it("toggles its value", () => {
      const onToggle = vi.fn();

      renderWithI18n(
        <QuizFilterGroup
          heading="Ile masz czasu"
          options={OPTIONS}
          onToggle={onToggle}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: /^20\+ min/ }));

      expect(onToggle).toHaveBeenCalledWith("long");
    });
  });
});
