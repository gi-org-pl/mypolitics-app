import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import { useLayoutEffect, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { useNewCategoryFocus } from "./useNewCategoryFocus";

// A list of names with an add button, as the panel lays them out.
const Names = ({
  isExpecting,
  onLayout,
}: {
  isExpecting: boolean;
  onLayout?: (focused: Element | null) => void;
}) => {
  const [ids, setIds] = useState(["a"]);
  const focus = useNewCategoryFocus(ids);

  useLayoutEffect(() => onLayout?.(document.activeElement));

  return (
    <>
      <ul ref={focus.listRef}>
        {ids.map((id) => (
          <li key={id} data-category-id={id}>
            <input aria-label={id} />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => {
          if (isExpecting) focus.expect();
          setIds((current) => [...current, `n${current.length}`]);
        }}
      >
        add
      </button>
    </>
  );
};

describe("useNewCategoryFocus()", () => {
  describe("when a category is added after `expect`", () => {
    it("focuses the new category's name", () => {
      render(<Names isExpecting />);

      fireEvent.click(screen.getByRole("button"));

      expect(document.activeElement).toBe(screen.getByLabelText("n1"));
    });

    it("does so before the page is shown, so no key falls in between", () => {
      const onLayout = vi.fn();

      render(<Names isExpecting onLayout={onLayout} />);
      fireEvent.click(screen.getByRole("button"));

      expect(onLayout).toHaveBeenLastCalledWith(screen.getByLabelText("n1"));
      expect(onLayout).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the list changes without `expect`", () => {
    it("leaves the focus where it is", () => {
      render(<Names isExpecting={false} />);

      const button = screen.getByRole("button");

      button.focus();
      fireEvent.click(button);

      expect(document.activeElement).toBe(button);
    });
  });

  describe("when the list renders again before the new category is in it", () => {
    it("keeps waiting for it", () => {
      const list = document.createElement("ul");
      const item = document.createElement("li");
      const input = document.createElement("input");

      item.dataset.categoryId = "b";
      item.append(input);
      list.append(item);
      document.body.append(list);

      const { result, rerender } = renderHook(
        ({ ids }) => useNewCategoryFocus(ids),
        { initialProps: { ids: ["a"] } },
      );

      result.current.listRef.current = list;
      act(() => result.current.expect());
      rerender({ ids: ["a"] });

      expect(document.activeElement).not.toBe(input);

      rerender({ ids: ["a", "b"] });

      expect(document.activeElement).toBe(input);
      list.remove();
    });
  });
});
