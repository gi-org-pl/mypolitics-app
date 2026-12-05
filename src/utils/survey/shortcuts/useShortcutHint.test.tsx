import { act, fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { describe, expect, it } from "vitest";

import { useShortcutHint } from "./useShortcutHint";

const Control = () => {
  const ref = useRef<HTMLButtonElement>(null);
  const isShown = useShortcutHint(ref);

  return (
    <button ref={ref} type="button" data-hint={isShown}>
      Pomiń
    </button>
  );
};

const getHint = () => screen.getByRole("button").getAttribute("data-hint");

describe("useShortcutHint()", () => {
  describe.each([["Control"], ["Meta"]])("while %s is held", (key) => {
    it("shows the keys, and hides them when it is let go", () => {
      render(<Control />);

      expect(getHint()).toBe("false");

      fireEvent.keyDown(window, { key });
      expect(getHint()).toBe("true");

      fireEvent.keyUp(window, { key });
      expect(getHint()).toBe("false");
    });
  });

  describe("when the window loses the focus", () => {
    it("hides them", () => {
      render(<Control />);

      fireEvent.keyDown(window, { key: "Control" });
      act(() => {
        window.dispatchEvent(new Event("blur"));
      });

      expect(getHint()).toBe("false");
    });
  });

  describe("when another key is pressed or let go", () => {
    it("changes nothing", () => {
      render(<Control />);

      fireEvent.keyDown(window, { key: "a" });
      expect(getHint()).toBe("false");

      fireEvent.keyDown(window, { key: "Control" });
      fireEvent.keyUp(window, { key: "a" });
      expect(getHint()).toBe("true");
    });
  });

  describe("given a dialog open over the control", () => {
    it("shows nothing", () => {
      render(
        <>
          <Control />
          <div role="dialog" aria-label="Zacznij od nowa" />
        </>,
      );

      fireEvent.keyDown(window, { key: "Control" });

      expect(getHint()).toBe("false");
    });
  });
});
