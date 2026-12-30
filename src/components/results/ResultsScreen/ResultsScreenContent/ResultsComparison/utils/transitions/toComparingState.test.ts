import { describe, expect, it } from "vitest";

import {
  Agreement,
  ComparisonMode,
  type OrientationSide,
} from "@/types/comparison";
import { getAgreementScore } from "@/utils/comparison/agreement/getAgreementScore";
import { getComparisonCounts } from "@/utils/comparison/agreement/getComparisonCounts";
import { getComparedQuestions } from "@/utils/comparison/answers/getComparedQuestions";
import { friendModules } from "@/utils/result-modules/resolvedModules.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";

import {
  coveredOrientation,
  moduleFriendResult,
  moduleTaker,
  otherTaker,
  partialOrientation,
} from "../../ResultsComparison.fixtures";
import {
  ComparisonStatus,
  ComparisonView,
} from "../../ResultsComparison.types";
import { toFriendSide } from "../friend/toFriendSide";
import { toComparingState } from "./toComparingState";

const friend = toFriendSide(moduleFriendResult, "Znajomy");
const orientation: OrientationSide = {
  mode: ComparisonMode.Orientation,
  orientation: partialOrientation,
};

describe("toComparingState()", () => {
  describe("given a friend", () => {
    const state = toComparingState(friend, moduleTaker);

    it("starts a comparison with the friend", () => {
      expect(state.status).toBe(ComparisonStatus.Comparing);
      expect(state.other).toBe(friend);
    });

    it("counts the agreement score from the answers of both", () => {
      // The taker chose the first answer of q1-q4; the friend the same one of
      // q3 only, and q5 the taker left.
      expect(state.score).toBe(25);
      expect(state.score).toBe(
        getAgreementScore(
          moduleTaker.survey,
          moduleTaker.result.answers,
          friend,
        ),
      );
    });

    it("counts the questions the score is made of", () => {
      const { agreements, answered, total } = state.counts;

      expect(state.counts).toEqual(
        getComparisonCounts(
          getComparedQuestions(
            moduleTaker.survey,
            moduleTaker.result.answers,
            friend,
          ),
        ),
      );
      expect(agreements[Agreement.Agree]).toBe(1);
      expect(agreements[Agreement.Disagree]).toBe(3);
      expect(total).toBe(moduleTaker.survey.questions.length);
      expect(answered).toBeLessThanOrEqual(total);
    });

    it("resolves the result of the friend as the result of the taker, against the leader of the taker", () => {
      expect(state.modules).toEqual(friendModules);
      expect(state.modules?.map(({ id }) => id)).toEqual(
        moduleTaker.resolved.modules.map(({ id }) => id),
      );
    });

    it("has every view, the results first, and shows the results", () => {
      expect(state.views).toEqual([
        ComparisonView.Results,
        ComparisonView.Questions,
        ComparisonView.Overview,
      ]);
      expect(state.view).toBe(ComparisonView.Results);
    });
  });

  describe("given an orientation", () => {
    const state = toComparingState(orientation, moduleTaker);

    it("starts a comparison with the orientation", () => {
      expect(state.status).toBe(ComparisonStatus.Comparing);
      expect(state.other).toBe(orientation);
    });

    it("counts the agreement score from the answers that list the orientation", () => {
      expect(state.score).toBe(
        getAgreementScore(
          moduleTaker.survey,
          moduleTaker.result.answers,
          orientation,
        ),
      );
      expect(state.score).toEqual(expect.any(Number));
    });

    it("resolves nothing for one that answers less than 80% of the quiz", () => {
      expect(state.modules).toBeUndefined();
    });

    it("has the questions and the overview, and shows the questions", () => {
      expect(state.views).toEqual([
        ComparisonView.Questions,
        ComparisonView.Overview,
      ]);
      expect(state.view).toBe(ComparisonView.Questions);
    });
  });

  describe("given a result that is not the viewer's", () => {
    it("draws its person in the place of the viewer", () => {
      expect(toComparingState(orientation, otherTaker).taker).toBe(
        otherTaker.pagePerson,
      );
      expect(toComparingState(orientation, moduleTaker).taker).toBeUndefined();
    });
  });

  describe("given an other side no question can be compared on", () => {
    it("has no score", () => {
      expect(
        toComparingState(
          {
            mode: ComparisonMode.Orientation,
            orientation: createOrientation("unlisted"),
          },
          moduleTaker,
        ).score,
      ).toBeUndefined();
    });
  });

  describe("given an orientation that answers at least 80% of the quiz", () => {
    const state = toComparingState(
      { mode: ComparisonMode.Orientation, orientation: coveredOrientation },
      moduleTaker,
    );

    it("lays it over the modules, placed by its answers, with every view", () => {
      expect(state.modules?.length).toBeGreaterThan(0);
      expect(state.views).toEqual([
        ComparisonView.Results,
        ComparisonView.Questions,
        ComparisonView.Overview,
      ]);
      expect(state.view).toBe(ComparisonView.Results);
    });
  });
});
