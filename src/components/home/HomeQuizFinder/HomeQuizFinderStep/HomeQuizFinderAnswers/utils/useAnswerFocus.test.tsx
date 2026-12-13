import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useAnswerFocus } from "./useAnswerFocus";

const Group = ({
  startIndex,
  isFocusedOnMount,
}: {
  startIndex?: number;
  isFocusedOnMount?: boolean;
}) => {
  const { groupRef, focusIndex, onKeyDown, onFocus } = useAnswerFocus(
    startIndex,
    isFocusedOnMount,
  );

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
    >
      {["A", "B", "C"].map((name, index) => (
        <button
          key={name}
          type="button"
          role="radio"
          aria-checked={false}
          tabIndex={index === focusIndex ? 0 : -1}
        >
          {name}
        </button>
      ))}
    </div>
  );
};

const getRadio = (name: string) => screen.getByRole("radio", { name });

describe("useAnswerFocus()", () => {
  describe("given a new group", () => {
    it("lets Tab reach the first answer only", () => {
      render(<Group />);

      expect(getRadio("A")).toHaveAttribute("tabindex", "0");
      expect(getRadio("B")).toHaveAttribute("tabindex", "-1");
      expect(document.body).toHaveFocus();
    });
  });

  describe("given a group that starts at a chosen answer", () => {
    it("lets Tab reach that answer", () => {
      render(<Group startIndex={2} />);

      expect(getRadio("C")).toHaveAttribute("tabindex", "0");
      expect(getRadio("A")).toHaveAttribute("tabindex", "-1");
    });

    it("puts the focus on it when asked to", () => {
      render(<Group startIndex={1} isFocusedOnMount />);

      expect(getRadio("B")).toHaveFocus();
    });
  });

  describe("when an arrow is pressed on an answer", () => {
    it("moves the focus to the next answer, which Tab reaches from then on", () => {
      render(<Group />);
      getRadio("A").focus();

      fireEvent.keyDown(getRadio("A"), { key: "ArrowDown" });

      expect(getRadio("B")).toHaveFocus();
      expect(getRadio("B")).toHaveAttribute("tabindex", "0");
      expect(getRadio("A")).toHaveAttribute("tabindex", "-1");
    });

    it("goes round from the first answer to the last", () => {
      render(<Group />);
      getRadio("A").focus();

      fireEvent.keyDown(getRadio("A"), { key: "ArrowLeft" });

      expect(getRadio("C")).toHaveFocus();
    });
  });

  describe("when another key is pressed", () => {
    it("moves nothing and leaves the key to the answer", () => {
      render(<Group />);
      getRadio("A").focus();

      const isDefault = fireEvent.keyDown(getRadio("A"), { key: "Enter" });

      expect(isDefault).toBe(true);
      expect(getRadio("A")).toHaveFocus();
    });
  });

  describe("when an answer takes the focus by a click", () => {
    it("becomes the one Tab reaches", () => {
      render(<Group />);

      act(() => {
        getRadio("C").focus();
      });

      expect(getRadio("C")).toHaveAttribute("tabindex", "0");
    });
  });
});
