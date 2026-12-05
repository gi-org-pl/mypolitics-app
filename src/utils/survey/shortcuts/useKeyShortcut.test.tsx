import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { ActionShortcutKey } from "@/types/shortcuts";

import { useKeyShortcut } from "./useKeyShortcut";

// The engine's own matching, for every selector a case does not decide.
const MATCHES = Element.prototype.matches;

interface ControlProps {
  shortcut?: ActionShortcutKey;
  onPress: () => void;
  isDisabled?: boolean;
  isHidden?: boolean;
}

// A control as the questionnaire draws one, with a field and another button
// beside it.
const Control = ({
  shortcut = "ArrowRight",
  onPress,
  isDisabled = false,
  isHidden = false,
}: ControlProps) => {
  const { ref, isHintShown } = useKeyShortcut<HTMLButtonElement>(shortcut);

  return (
    <div hidden={isHidden}>
      <button
        ref={ref}
        type="button"
        aria-keyshortcuts={shortcut}
        disabled={isDisabled}
        data-hint={isHintShown}
        onClick={onPress}
      >
        Pomiń
      </button>
      <button type="button">Inny</button>
      <input aria-label="Pole" />
    </div>
  );
};

const press = (
  code: string,
  init: KeyboardEventInit = {},
  target: Element | Window = window,
) => fireEvent.keyDown(target, { code, ...init });

describe("useKeyShortcut()", () => {
  describe.each([
    ["ArrowLeft"],
    ["ArrowRight"],
    ["Space"],
    ["Backspace"],
  ] as const)("given a control of %s", (shortcut) => {
    describe("when that key is pressed", () => {
      it("presses the control once, and keeps the browser from doing anything else", () => {
        const onPress = vi.fn();
        render(<Control shortcut={shortcut} onPress={onPress} />);

        expect(press(shortcut)).toBe(false);
        expect(onPress).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe("when another key is pressed", () => {
    it("presses nothing", () => {
      const onPress = vi.fn();
      render(<Control onPress={onPress} />);

      expect(press("ArrowLeft")).toBe(true);
      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe("when the key cannot press the control", () => {
    it.each([
      ["with Ctrl held", { ctrlKey: true }],
      ["with Meta held", { metaKey: true }],
      ["with Alt held", { altKey: true }],
      ["held down", { repeat: true }],
    ])("presses nothing %s", (_, init) => {
      const onPress = vi.fn();
      render(<Control onPress={onPress} />);

      expect(press("ArrowRight", init)).toBe(true);
      expect(onPress).not.toHaveBeenCalled();
    });

    it("leaves a key typed into a field to the field", () => {
      const onPress = vi.fn();
      render(<Control onPress={onPress} />);

      expect(press("ArrowRight", {}, screen.getByLabelText("Pole"))).toBe(true);
      expect(onPress).not.toHaveBeenCalled();
    });

    it("presses nothing on a disabled control", () => {
      const onPress = vi.fn();
      render(<Control onPress={onPress} isDisabled />);

      expect(press("ArrowRight")).toBe(true);
      expect(onPress).not.toHaveBeenCalled();
    });

    it("presses nothing on a control that is not on screen", () => {
      const onPress = vi.fn();
      render(<Control onPress={onPress} isHidden />);

      press("ArrowRight");

      expect(onPress).not.toHaveBeenCalled();
    });

    it("presses nothing behind an open dialog", () => {
      const onPress = vi.fn();
      render(
        <>
          <Control onPress={onPress} />
          <div role="dialog" aria-label="Zacznij od nowa" />
        </>,
      );

      press("ArrowRight");

      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe("given Space", () => {
    afterEach(() => vi.restoreAllMocks());

    // Whether the engine shows a focus ring: jsdom does not decide it the
    // way a browser does, so each case says it.
    const showFocusRing = (isShown: boolean) =>
      vi.spyOn(Element.prototype, "matches").mockImplementation(function (
        this: Element,
        selector: string,
      ) {
        return selector === ":focus-visible"
          ? isShown
          : MATCHES.call(this, selector);
      });

    it("leaves Space on a control the keyboard has focused to that control", () => {
      const onPress = vi.fn();
      render(<Control shortcut="Space" onPress={onPress} />);
      showFocusRing(true);

      expect(
        press("Space", {}, screen.getByRole("button", { name: "Inny" })),
      ).toBe(true);
      expect(
        press("Space", {}, screen.getByRole("button", { name: "Pomiń" })),
      ).toBe(true);
      expect(onPress).not.toHaveBeenCalled();
    });

    it("presses the control from the page and from a control focused by a click", () => {
      const onPress = vi.fn();
      render(<Control shortcut="Space" onPress={onPress} />);
      showFocusRing(false);

      press("Space", {}, document.body);
      press("Space", {}, screen.getByRole("button", { name: "Inny" }));

      expect(onPress).toHaveBeenCalledTimes(2);
    });
  });

  describe("while Ctrl is held", () => {
    it("shows the key of the control", () => {
      render(<Control onPress={vi.fn()} />);

      fireEvent.keyDown(window, { key: "Control" });

      expect(screen.getByRole("button", { name: "Pomiń" })).toHaveAttribute(
        "data-hint",
        "true",
      );
    });
  });

  describe("when the control is gone", () => {
    it("stops listening", () => {
      const onPress = vi.fn();
      const { unmount } = render(<Control onPress={onPress} />);

      unmount();
      press("ArrowRight");

      expect(onPress).not.toHaveBeenCalled();
    });
  });
});
