import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useSendChoice } from "./useSendChoice";

const QUIZZES = [
  createMyQuiz({ id: "a1", source: "account", status: "returned" }),
  createMyQuiz({ id: "d1" }),
  createMyQuiz({ id: "d2" }),
  createMyQuiz({ id: "d3" }),
];
const CHECKS = { "device-d3": { blockingCount: 2, needsChoice: false } };

const render = (quizzes: MyQuiz[] = QUIZZES) =>
  renderHook(({ list }) => useSendChoice(list, CHECKS), {
    initialProps: { list: quizzes },
  });

const ids = (quizzes: readonly MyQuiz[]) => quizzes.map(({ id }) => id);

describe("useSendChoice()", () => {
  it("starts with nothing ticked, out of the drafts that are ready", () => {
    const { result } = render();

    expect(result.current).toMatchObject({
      chosen: [],
      total: 2,
      isAllChosen: false,
    });
  });

  describe("when all are ticked", () => {
    it("leaves out a quiz sent back and one that is not ready", () => {
      const { result } = render();

      act(() => result.current.toggleAll());

      expect(ids(result.current.chosen)).toEqual(["d1", "d2"]);
      expect(result.current.isAllChosen).toBe(true);
    });

    it("unticks them again, and keeps a quiz sent back ticked by hand", () => {
      const { result } = render();

      act(() => result.current.toggle("account-a1"));
      act(() => result.current.toggleAll());

      expect(ids(result.current.chosen)).toEqual(["a1", "d1", "d2"]);
      expect(result.current.total).toBe(3);

      act(() => result.current.toggleAll());

      expect(ids(result.current.chosen)).toEqual(["a1"]);
    });
  });

  it("ticks and unticks one quiz, in the order of the list", () => {
    const { result } = render();

    act(() => result.current.toggle("device-d2"));
    act(() => result.current.toggle("device-d1"));

    expect(ids(result.current.chosen)).toEqual(["d1", "d2"]);
    expect(result.current.isAllChosen).toBe(true);

    act(() => result.current.toggle("device-d1"));

    expect(ids(result.current.chosen)).toEqual(["d2"]);
    expect(result.current.isAllChosen).toBe(false);
  });

  it("drops a quiz that was sent meanwhile", () => {
    const { result, rerender } = render();

    act(() => result.current.toggleAll());
    rerender({
      list: QUIZZES.map((quiz) =>
        quiz.id === "d1" ? { ...quiz, status: "in-review" } : quiz,
      ),
    });

    expect(ids(result.current.chosen)).toEqual(["d2"]);
    expect(result.current.total).toBe(1);
  });

  describe("given only quizzes sent back", () => {
    it("has no all to tick", () => {
      const { result } = render([QUIZZES[0]]);

      expect(result.current).toMatchObject({
        hasAll: false,
        isAllChosen: false,
        total: 0,
      });
    });
  });
});
