import { describe, expect, it } from "vitest";

import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";
import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { createExampleAnswers } from "./createExampleAnswers";
import { getExampleResult } from "./getExampleResult";
import { getQuizExamples } from "./getQuizExamples";

// A ranking of committees - here the parties of the test quiz, which the
// answers feed through their ideologies.
const COMMITTEES = createResultModule("committees", "horizontal_bar", {
  orientationIds: ["liberal", "socialist", "green"],
  values: { title: "Komitety" },
});

describe("getQuizExamples()", () => {
  describe("given the identity quiz", () => {
    const examples = getQuizExamples(identityResultQuiz, "mypolitics");

    it("finds three examples with three different leading identities", () => {
      expect(examples).toHaveLength(3);
      expect(new Set(examples.map(({ leader }) => leader?.id)).size).toBe(3);
      expect(examples[0].seed).toBe(0);
    });

    it("resolves each kept seed from its own answer set, as a taker's result", () => {
      for (const example of examples) {
        const result = getExampleResult(
          identityResultQuiz,
          createExampleAnswers(identityResultQuiz, "mypolitics", example.seed),
        );

        expect(example.result).toEqual(result);
        expect(example.resolved).toEqual(
          resolveResult(identityResultQuiz, result),
        );
        expect(example.resolved.header?.orientation).toEqual(example.leader);
      }
    });

    it("keeps only examples whose leader is at least a partial match", () => {
      for (const example of examples) {
        expect(example.resolved.header?.confidence).toBeGreaterThanOrEqual(50);
      }
    });

    it("finds the same examples on every call", () => {
      expect(
        getQuizExamples(identityResultQuiz, "mypolitics").map(
          ({ seed }) => seed,
        ),
      ).toEqual(examples.map(({ seed }) => seed));
    });

    it("draws the identity, the compass and the ideologies in the examples", () => {
      expect(examples[0].resolved.modules.map(({ type }) => type)).toEqual(
        expect.arrayContaining(["archetype", "nolan_chart", "multi_axis"]),
      );
    });
  });

  describe("given a quiz whose results always have the same leader", () => {
    it("keeps the first seed, as the one example, after fifty tries", () => {
      const survey = {
        ...moduleQuiz,
        resultModules: [createResultModule("traits", "traits")],
      };

      expect(getQuizExamples(survey, "jeden-lider")).toEqual([
        expect.objectContaining({ seed: 0, leader: undefined }),
      ]);
    });

    it("stops at the try limit it is given", () => {
      const survey = { ...moduleQuiz, resultModules: [COMMITTEES] };

      expect(
        getQuizExamples(survey, "mypolitics", 3, 1).map(({ seed }) => seed),
      ).toEqual([0]);
    });
  });

  describe("given a quiz with a committee ranking", () => {
    it("draws the committee ranking computed from each answer set", () => {
      const survey = { ...moduleQuiz, resultModules: [COMMITTEES] };

      for (const example of getQuizExamples(survey, "wyborczy-2023")) {
        expect(example.resolved.modules.map(({ type }) => type)).toEqual([
          "horizontal_bar",
        ]);
        expect(example.resolved).toEqual(resolveResult(survey, example.result));
      }
      expect(getQuizExamples(survey, "wyborczy-2023")[0].resolved).not.toEqual(
        resolveResult(survey, moduleQuizResult),
      );
    });
  });
});
