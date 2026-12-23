import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  DifferenceFilter,
  type FriendSide,
  type OtherSide,
} from "@/types/comparison";

import {
  exampleAnswers,
  exampleFriendSide,
  exampleOrientationSide,
  exampleQuiz,
  exampleSecondFriendSide,
} from "../ComparisonQuestions.fixtures";
import type { ComparisonQuestionsControls } from "../ComparisonQuestions.types";
import { useComparisonQuestions } from "./useComparisonQuestions";

const NO_FRIENDS: FriendSide[] = [];

const renderView = (
  other: OtherSide = exampleOrientationSide,
  filter: DifferenceFilter = DifferenceFilter.All,
  friends: FriendSide[] = NO_FRIENDS,
) =>
  renderHook(
    ({ side, chosen }) =>
      useComparisonQuestions(
        exampleQuiz,
        exampleAnswers,
        { other: side, friends },
        chosen,
      ),
    { initialProps: { side: other, chosen: filter } },
  );

const getIds = (view: ComparisonQuestionsControls) =>
  view.listed.map(({ question }) => question.id).sort();

describe("useComparisonQuestions()", () => {
  describe("when the view is first shown", () => {
    it("lists every question of the quiz, and searches for nothing", () => {
      const { result } = renderView();

      expect(getIds(result.current)).toEqual(
        exampleQuiz.questions.map(({ id }) => id).sort(),
      );
      expect(result.current.search).toBe("");
    });

    it("counts the questions of each filter", () => {
      const { result } = renderView(exampleFriendSide);
      const { counts } = result.current;

      expect(counts[DifferenceFilter.Difference]).toBe(3);
      expect(counts[DifferenceFilter.All]).toBe(exampleQuiz.questions.length);
    });

    it("lists the questions furthest apart first", () => {
      const { result } = renderView(exampleFriendSide);
      const distances = result.current.listed.map(({ distance }) => distance);
      const known = distances.filter((distance) => distance !== undefined);

      expect(known).toEqual([...known].sort((a, b) => (b ?? 0) - (a ?? 0)));
      expect(distances.slice(known.length).every((d) => d === undefined)).toBe(
        true,
      );
    });
  });

  describe("given the filter of differences", () => {
    it("lists the questions the two answer differently", () => {
      const { result } = renderView(
        exampleFriendSide,
        DifferenceFilter.Difference,
      );

      expect(getIds(result.current)).toEqual(["future", "housing", "prices"]);
    });
  });

  describe("given a group", () => {
    it("counts and lists as differences the questions not everyone answers the same", () => {
      const { result } = renderView(
        exampleFriendSide,
        DifferenceFilter.Difference,
        [exampleFriendSide, exampleSecondFriendSide],
      );

      expect(getIds(result.current)).toEqual([
        "breadwinner",
        "democracy",
        "future",
        "housing",
        "prices",
        "vaccines",
      ]);
      expect(result.current.counts[DifferenceFilter.Difference]).toBe(6);
      expect(result.current.counts[DifferenceFilter.Agreement]).toBe(0);
    });
  });

  describe("when a text is searched for", () => {
    it("keeps the text as typed, and narrows the list and the counts by it", () => {
      const { result } = renderView();

      act(() => result.current.setSearch("MIESZKA"));

      expect(result.current.search).toBe("MIESZKA");
      expect(result.current.listed.length).toBeLessThan(
        exampleQuiz.questions.length,
      );
      expect(result.current.counts[DifferenceFilter.All]).toBe(
        result.current.listed.length,
      );
    });
  });

  describe("when the filter changes", () => {
    it("lists the questions of the new filter", () => {
      const { result, rerender } = renderView(exampleFriendSide);

      rerender({
        side: exampleFriendSide,
        chosen: DifferenceFilter.Difference,
      });

      expect(getIds(result.current)).toEqual(["future", "housing", "prices"]);
    });
  });
});
