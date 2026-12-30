import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizTitle } from "./MyQuizTitle";
import type { MyQuizTitleProps } from "./MyQuizTitle.types";

const render = (props: Partial<MyQuizTitleProps> = {}) => {
  const onCopy = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <MyQuizTitle
        id="title"
        title="Szkoła marzeń"
        onCopy={onCopy}
        layout="card"
        {...props}
      />
    </MemoryRouter>,
  );

  return { onCopy };
};

describe("<MyQuizTitle />", () => {
  describe("given a quiz that opens in the editor", () => {
    it("is a heading holding the link", () => {
      render({ action: { kind: "open", to: "/editor/d1" } });

      expect(
        screen.getByRole("heading", { name: "Szkoła marzeń" }),
      ).toHaveAttribute("id", "title");
      expect(
        screen.getByRole("link", { name: "Szkoła marzeń" }),
      ).toHaveAttribute("href", "/editor/d1");
    });
  });

  describe("given a quiz of the account to copy first", () => {
    it("is a button that asks for the copy", () => {
      const { onCopy } = render({ action: { kind: "copy", quizId: "a1" } });

      fireEvent.click(screen.getByRole("button", { name: "Szkoła marzeń" }));

      expect(onCopy).toHaveBeenCalledWith("a1");
    });

    it("stays within the card when a word of the title is very long", () => {
      render({ action: { kind: "copy", quizId: "a1" } });

      expect(screen.getByRole("button", { name: "Szkoła marzeń" })).toHaveClass(
        "max-w-full",
      );
    });

    it("cannot be pressed again while the copy is on its way", () => {
      render({ action: { kind: "copy", quizId: "a1" }, isCopying: true });

      const button = screen.getByRole("button", { name: "Szkoła marzeń" });

      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("given a quiz with nothing to open", () => {
    it("is plain text", () => {
      render({ layout: "row" });

      expect(
        screen.getByRole("heading", { name: "Szkoła marzeń" }),
      ).toBeVisible();
      expect(screen.queryByRole("link")).toBeNull();
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given a quiz without a title", () => {
    it.each(["card", "row"] as const)("says so, dimmed (%s)", (layout) => {
      render({ title: undefined, layout });

      expect(screen.getByRole("heading", { name: "Bez tytułu" })).toHaveClass(
        "opacity-72",
      );
    });
  });
});
