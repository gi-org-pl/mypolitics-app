import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useAnswerShortcuts } from "./useAnswerShortcuts";

interface ListProps {
  onChoose: (name: string) => void;
  isHidden?: boolean;
}

// A list as the answers draw it: buttons that say their shortcut, the
// second one disabled.
const List = ({ onChoose, isHidden = false }: ListProps) => {
  const { listRef, isHintShown } = useAnswerShortcuts<HTMLDivElement>();

  return (
    <div hidden={isHidden}>
      <div ref={listRef} data-hint={isHintShown}>
        {["Pierwsza", "Druga", "Trzecia"].map((name, index) => (
          <button
            key={name}
            type="button"
            aria-keyshortcuts={String(index + 1)}
            disabled={index === 1}
            onClick={() => onChoose(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <input aria-label="Pole" />
    </div>
  );
};

const press = (init: KeyboardEventInit, target: Element | Window = window) =>
  fireEvent.keyDown(target, init);

const getHint = () =>
  screen.getByText("Pierwsza").parentElement?.getAttribute("data-hint");

describe("useAnswerShortcuts()", () => {
  describe("when a digit is pressed", () => {
    it.each([
      ["the digit row", "Digit3"],
      ["the numeric keypad", "Numpad3"],
    ])("chooses the answer with that number, from %s", (_, code) => {
      const onChoose = vi.fn();
      render(<List onChoose={onChoose} />);

      press({ code, key: "3" });

      expect(onChoose).toHaveBeenCalledExactlyOnceWith("Trzecia");
    });

    it("tells the browser it took the key", () => {
      render(<List onChoose={vi.fn()} />);

      expect(press({ code: "Digit1", key: "1" })).toBe(false);
    });
  });

  describe("when a digit cannot choose anything", () => {
    it.each([
      ["a disabled answer", { code: "Digit2", key: "2" }],
      ["no answer with that number", { code: "Digit7", key: "7" }],
      ["no digit", { code: "KeyA", key: "a" }],
      ["Ctrl held", { code: "Digit1", key: "1", ctrlKey: true }],
      ["Meta held", { code: "Digit1", key: "1", metaKey: true }],
      ["Alt held", { code: "Digit1", key: "1", altKey: true }],
      ["a key held down", { code: "Digit1", key: "1", repeat: true }],
    ])("chooses nothing: %s", (_, init) => {
      const onChoose = vi.fn();
      render(<List onChoose={onChoose} />);

      press(init);

      expect(onChoose).not.toHaveBeenCalled();
    });

    it("leaves a digit typed into a field to the field", () => {
      const onChoose = vi.fn();
      render(<List onChoose={onChoose} />);

      expect(
        press({ code: "Digit1", key: "1" }, screen.getByLabelText("Pole")),
      ).toBe(true);
      expect(onChoose).not.toHaveBeenCalled();
    });

    it("chooses nothing in a list that is not on screen", () => {
      const onChoose = vi.fn();
      render(<List onChoose={onChoose} isHidden />);

      press({ code: "Digit1", key: "1" });

      expect(onChoose).not.toHaveBeenCalled();
    });
  });

  describe("while a dialog is open over the list", () => {
    it("chooses nothing and shows no numbers", () => {
      const onChoose = vi.fn();
      render(
        <>
          <List onChoose={onChoose} />
          <div role="dialog" aria-label="Zacznij od nowa">
            <button type="button">Tak</button>
          </div>
        </>,
      );

      press({ code: "Digit1", key: "1" }, screen.getByText("Tak"));
      press({ key: "Control", code: "ControlLeft" });

      expect(onChoose).not.toHaveBeenCalled();
      expect(getHint()).toBe("false");
    });
  });

  describe("while Ctrl or Meta is held", () => {
    it.each([["Control"], ["Meta"]])(
      "shows the numbers while %s is held, and hides them when it is let go",
      (key) => {
        render(<List onChoose={vi.fn()} />);

        expect(getHint()).toBe("false");

        press({ key, code: `${key}Left` });
        expect(getHint()).toBe("true");

        fireEvent.keyUp(window, { key, code: `${key}Left` });
        expect(getHint()).toBe("false");
      },
    );

    it("hides them when the window loses the focus", () => {
      render(<List onChoose={vi.fn()} />);

      press({ key: "Control", code: "ControlLeft" });
      act(() => {
        window.dispatchEvent(new Event("blur"));
      });

      expect(getHint()).toBe("false");
    });

    it("does not change for another key let go", () => {
      render(<List onChoose={vi.fn()} />);

      press({ key: "Control", code: "ControlLeft" });
      fireEvent.keyUp(window, { key: "a", code: "KeyA" });

      expect(getHint()).toBe("true");
    });
  });

  describe("when the list is gone", () => {
    it("stops listening", () => {
      const onChoose = vi.fn();
      const { unmount } = render(<List onChoose={onChoose} />);

      unmount();
      press({ code: "Digit1", key: "1" });

      expect(onChoose).not.toHaveBeenCalled();
    });
  });
});
