import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { CategoryOption } from "@/types/editor";

import { useGhostCategory } from "./useGhostCategory";

const CATEGORIES: CategoryOption[] = [
  { id: "transport", name: "Transport" },
  { id: "finance", name: "Finanse" },
];

const renderGhostCategory = (filterCategoryId: string | null) =>
  renderHook(({ categories, filter }) => useGhostCategory(categories, filter), {
    initialProps: {
      categories: CATEGORIES as readonly CategoryOption[],
      filter: filterCategoryId,
    },
  });

describe("useGhostCategory", () => {
  describe("given a list that is not filtered", () => {
    it("gives no category", () => {
      const { result } = renderGhostCategory(null);

      expect(result.current.categoryId).toBeNull();
    });
  });

  describe("given a list filtered by a category", () => {
    it("gives that category", () => {
      const { result } = renderGhostCategory("finance");

      expect(result.current.categoryId).toBe("finance");
    });
  });

  describe("given a filter by a category the quiz no longer has", () => {
    it("gives no category", () => {
      const { result } = renderGhostCategory("gone");

      expect(result.current.categoryId).toBeNull();
    });
  });

  describe("when a category is picked", () => {
    it("gives the picked one over the filter, also 'no category'", () => {
      const { result } = renderGhostCategory("finance");

      act(() => result.current.pick("transport"));
      expect(result.current.categoryId).toBe("transport");

      act(() => result.current.pick(null));
      expect(result.current.categoryId).toBeNull();
    });

    it("drops the pick when reset", () => {
      const { result } = renderGhostCategory("finance");

      act(() => result.current.pick("transport"));
      act(() => result.current.reset());

      expect(result.current.categoryId).toBe("finance");
    });

    it("drops the pick when the filter changes", () => {
      const { result, rerender } = renderGhostCategory(null);

      act(() => result.current.pick("transport"));
      rerender({ categories: CATEGORIES, filter: "finance" });

      expect(result.current.categoryId).toBe("finance");
    });

    it("drops the pick when its category is deleted", () => {
      const { result, rerender } = renderGhostCategory(null);

      act(() => result.current.pick("transport"));
      rerender({ categories: [CATEGORIES[1]], filter: null });

      expect(result.current.categoryId).toBeNull();
    });
  });
});
