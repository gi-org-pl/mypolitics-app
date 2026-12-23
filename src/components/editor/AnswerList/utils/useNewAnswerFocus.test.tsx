import { render, screen } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { describe, expect, it, vi } from "vitest";

import { useNewAnswerFocus } from "./useNewAnswerFocus";

const List = ({
  ids,
  expectNew = false,
  onLayout,
}: {
  ids: string[];
  expectNew?: boolean;
  onLayout?: (focused: Element | null) => void;
}) => {
  const focus = useNewAnswerFocus(ids);

  if (expectNew) focus.expect();

  useLayoutEffect(() => onLayout?.(document.activeElement));

  return (
    <ol ref={focus.listRef}>
      {ids.map((id) => (
        <li key={id} data-answer-id={id}>
          <textarea aria-label={id} defaultValue={`${id} text`} />
        </li>
      ))}
    </ol>
  );
};

describe("useNewAnswerFocus()", () => {
  describe("when an answer is added after it was expected", () => {
    it("puts the focus on the new answer's text, the caret at its end", () => {
      const { rerender } = render(<List ids={["a1"]} expectNew />);

      rerender(<List ids={["a1", "a2"]} />);

      const field = screen.getByLabelText("a2") as HTMLTextAreaElement;

      expect(document.activeElement).toBe(field);
      expect(field.selectionStart).toBe(field.value.length);
    });

    it("does so before the page is shown, so no key falls in between", () => {
      const onLayout = vi.fn();
      const { rerender } = render(<List ids={["a1"]} expectNew />);

      rerender(<List ids={["a1", "a2"]} onLayout={onLayout} />);

      expect(onLayout).toHaveBeenCalledWith(screen.getByLabelText("a2"));
    });
  });

  describe("when the answers change without an expected one", () => {
    it("moves no focus", () => {
      const { rerender } = render(<List ids={["a1"]} />);

      rerender(<List ids={["a1", "a2"]} />);

      expect(document.activeElement).toBe(document.body);
    });
  });

  describe("when an expected change brings no new answer", () => {
    it("waits for the one that does", () => {
      const { rerender } = render(<List ids={["a1", "a2"]} expectNew />);

      rerender(<List ids={["a2"]} />);
      expect(document.activeElement).toBe(document.body);

      rerender(<List ids={["a2", "a3"]} />);
      expect(document.activeElement).toBe(screen.getByLabelText("a3"));
    });
  });
});
