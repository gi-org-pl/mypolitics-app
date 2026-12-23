import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizExampleChip } from "./QuizExampleChip";

describe("<QuizExampleChip />", () => {
  describe("given an example led by an orientation with an avatar", () => {
    it("names it, with its symbol alone on a phone and beside the name from the tablet up", () => {
      renderWithI18n(
        <QuizExampleChip
          leader={createOrientation("cd", "Centrowy demokrata", {
            imageUrl: "/cd.svg",
          })}
          number={1}
          isActive
          onSelect={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Centrowy demokrata" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-14",
        "md:size-10",
      );
      expect(screen.getByText("Centrowy demokrata")).toHaveClass(
        "max-md:sr-only",
      );
      expect(screen.getByRole("button")).toHaveClass("cursor-pointer");
    });
  });

  describe("given an example led by an orientation without an avatar", () => {
    it("shows a disc in its colour, as big as an avatar", () => {
      renderWithI18n(
        <QuizExampleChip
          leader={createOrientation("p", "Pragmatyzm", { color: "#4EB96F" })}
          number={2}
          isActive={false}
          onSelect={vi.fn()}
        />,
      );

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-14",
        "md:size-10",
      );
      expect(screen.getByRole("button")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    });
  });

  describe("given an example led by an orientation with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      renderWithI18n(
        <QuizExampleChip
          leader={createOrientation("cd", "Centrowy demokrata", {
            imageUrl: "/cd.svg",
            avatar: { kind: "emoji", emoji: "🗽" },
          })}
          number={1}
          isActive
          onSelect={vi.fn()}
        />,
      );

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
    });
  });

  describe("given an example nothing leads", () => {
    it("names it by its number", () => {
      renderWithI18n(
        <QuizExampleChip number={3} isActive={false} onSelect={vi.fn()} />,
      );

      expect(screen.getByRole("button")).toHaveTextContent("Przykład 3");
    });
  });

  describe("when pressed", () => {
    it("selects its example", () => {
      const onSelect = vi.fn();

      renderWithI18n(
        <QuizExampleChip number={1} isActive={false} onSelect={onSelect} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onSelect).toHaveBeenCalledTimes(1);
    });
  });
});
