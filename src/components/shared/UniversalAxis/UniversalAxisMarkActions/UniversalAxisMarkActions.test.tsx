import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { UniversalAxisMarkActions } from "./UniversalAxisMarkActions";

describe("<UniversalAxisMarkActions />", () => {
  describe("given an action for each drawn mark", () => {
    it.each([
      ["start", "left-0", "Co przesuwa Cię w lewo"],
      ["end", "right-0", "Co przesuwa Cię w prawo"],
    ] as const)(
      "puts a button named by its action over the mark at the %s",
      (_side, place, name) => {
        render(
          <UniversalAxisMarkActions
            actions={{
              start: { label: "Co przesuwa Cię w lewo", onClick: vi.fn() },
              end: { label: "Co przesuwa Cię w prawo", onClick: vi.fn() },
            }}
            hasStart
            hasEnd
          />,
        );

        const button = screen.getByRole("button", { name });

        expect(button).toHaveClass(
          "absolute",
          "top-0",
          place,
          "size-8",
          "cursor-pointer",
          "hover:bg-gi-primary/20",
          ...FOCUS_CLASS_NAME.split(" "),
        );
        expect(button).toHaveAttribute("aria-haspopup", "dialog");
        expect(button).toBeEmptyDOMElement();
      },
    );
  });

  describe("when a button is pressed", () => {
    it("runs the action of its side only", () => {
      const onStart = vi.fn();
      const onEnd = vi.fn();

      render(
        <UniversalAxisMarkActions
          actions={{
            start: { label: "Start", onClick: onStart },
            end: { label: "Koniec", onClick: onEnd },
          }}
          hasStart
          hasEnd
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Koniec" }));

      expect(onEnd).toHaveBeenCalledTimes(1);
      expect(onStart).not.toHaveBeenCalled();
    });
  });

  describe("given a side without an action or without a mark", () => {
    it("has no button there", () => {
      render(
        <UniversalAxisMarkActions
          actions={{ start: { label: "Start", onClick: vi.fn() } }}
          hasStart={false}
          hasEnd
        />,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given an action that opens nothing", () => {
    it("does not announce a dialog", () => {
      render(
        <UniversalAxisMarkActions
          actions={{
            start: { label: "Start", onClick: vi.fn(), opensDialog: false },
          }}
          hasStart
          hasEnd={false}
        />,
      );

      expect(screen.getByRole("button")).not.toHaveAttribute("aria-haspopup");
    });
  });
});
