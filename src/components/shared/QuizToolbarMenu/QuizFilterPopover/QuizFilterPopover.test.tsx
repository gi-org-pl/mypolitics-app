import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { QuizFilterPopover } from "./QuizFilterPopover";

describe("<QuizFilterPopover />", () => {
  describe("given content", () => {
    it("is a named group with the given id under the button", () => {
      render(
        <QuizFilterPopover
          id="filters"
          label="Filtry"
          buttonRef={createRef()}
          onClose={vi.fn()}
        >
          <button type="button">Partie</button>
        </QuizFilterPopover>,
      );

      const panel = screen.getByRole("group", { name: "Filtry" });

      expect(panel).toHaveAttribute("id", "filters");
      expect(panel).toHaveClass("absolute", "top-full", "right-0");
      expect(screen.getByRole("button", { name: "Partie" })).toBeVisible();
    });
  });

  describe("given that it starts at the left edge of the button on a tablet", () => {
    it("is aligned there below the xl breakpoint", () => {
      render(
        <QuizFilterPopover
          id="filters"
          label="Filtry"
          align="start-on-tablet"
          buttonRef={createRef()}
          onClose={vi.fn()}
        >
          <button type="button">Partie</button>
        </QuizFilterPopover>,
      );

      expect(screen.getByRole("group")).toHaveClass("max-xl:left-0");
    });
  });

  describe("given that it always starts at the left edge of the button", () => {
    it("is aligned there at every width", () => {
      render(
        <QuizFilterPopover
          id="filters"
          label="Filtry"
          align="start"
          buttonRef={createRef()}
          onClose={vi.fn()}
        >
          <button type="button">Partie</button>
        </QuizFilterPopover>,
      );

      const panel = screen.getByRole("group");

      expect(panel).toHaveClass("left-0");
      expect(panel).not.toHaveClass("right-0");
    });
  });

  describe("when Escape is pressed inside it", () => {
    it("closes", () => {
      const onClose = vi.fn();

      render(
        <QuizFilterPopover
          id="filters"
          label="Filtry"
          buttonRef={createRef()}
          onClose={onClose}
        >
          <button type="button">Partie</button>
        </QuizFilterPopover>,
      );
      fireEvent.keyDown(screen.getByRole("button", { name: "Partie" }), {
        key: "Escape",
      });

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
