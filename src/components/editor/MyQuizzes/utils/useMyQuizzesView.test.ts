import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { MyQuizGroup } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useMyQuizzesView } from "./useMyQuizzesView";

const FOUR = [
  createMyQuiz({
    id: "d",
    status: "draft",
    title: "Bez",
    changedAt: "2026-12-04T00:00:00Z",
  }),
  createMyQuiz({
    id: "r",
    status: "returned",
    title: "Ala",
    changedAt: "2026-12-01T00:00:00Z",
  }),
  createMyQuiz({
    id: "p",
    status: "published",
    title: "Cel",
    changedAt: "2026-12-03T00:00:00Z",
  }),
  createMyQuiz({
    id: "w",
    status: "in-review",
    title: "Dom",
    changedAt: "2026-12-02T00:00:00Z",
  }),
];
const ids = (groups: MyQuizGroup[]) => groups.map(({ front }) => front.id);

describe("useMyQuizzesView()", () => {
  describe("given four quizzes", () => {
    it("has filters and shows all of them by status", () => {
      const { result } = renderHook(() => useMyQuizzesView(FOUR));

      expect(result.current.hasFilters).toBe(true);
      expect(result.current.filter).toBe("all");
      expect(ids(result.current.visible)).toEqual(["r", "d", "w", "p"]);
    });
  });

  describe("given four versions of two quizzes", () => {
    it("shows the two quizzes, and has no filters for them", () => {
      const { result } = renderHook(() =>
        useMyQuizzesView(
          ["a1", "a2", "a3", "b1"].map((id, index) =>
            createMyQuiz({
              id,
              version: {
                id,
                previousVersionId: { a2: "a1", a3: "a2" }[id],
                createdAt: `2026-12-0${index + 1}T00:00:00Z`,
              },
            }),
          ),
        ),
      );

      expect(ids(result.current.visible).sort()).toEqual(["a3", "b1"]);
      expect(result.current.counts.all).toBe(2);
      expect(result.current.hasFilters).toBe(false);
    });
  });

  describe("given three quizzes", () => {
    it("has no filters, whatever was chosen", () => {
      const { result, rerender } = renderHook(
        ({ quizzes }) => useMyQuizzesView(quizzes),
        { initialProps: { quizzes: FOUR } },
      );

      act(() => result.current.setFilter("draft"));
      rerender({ quizzes: FOUR.slice(1) });

      expect(result.current.hasFilters).toBe(false);
      expect(result.current.filter).toBe("all");
      expect(result.current.visible).toHaveLength(3);
    });
  });

  describe("when a filter and an order are chosen", () => {
    it("shows the filter's quizzes in that order", () => {
      const { result } = renderHook(() =>
        useMyQuizzesView([
          ...FOUR,
          createMyQuiz({ id: "d2", status: "draft", title: "Akt" }),
        ]),
      );

      act(() => {
        result.current.setFilter("draft");
        result.current.setSort("title");
      });

      expect(result.current.sort).toBe("title");
      expect(ids(result.current.visible)).toEqual(["d2", "d"]);
    });
  });

  describe("when the last quiz of the chosen filter is gone", () => {
    it("falls back to all of them", () => {
      const { result, rerender } = renderHook(
        ({ quizzes }) => useMyQuizzesView(quizzes),
        { initialProps: { quizzes: [...FOUR, createMyQuiz({ id: "x" })] } },
      );

      act(() => result.current.setFilter("returned"));
      expect(ids(result.current.visible)).toEqual(["r"]);

      rerender({
        quizzes: [
          ...FOUR.filter(({ id }) => id !== "r"),
          createMyQuiz({ id: "x" }),
        ],
      });

      expect(result.current.filter).toBe("all");
      expect(result.current.visible).toHaveLength(4);
    });
  });
});
