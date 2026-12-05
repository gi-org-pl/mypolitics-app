import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";

import { addAnswerEffect } from "./addAnswerEffect";
import { addListItem } from "./addListItem";
import { addToAxisSide } from "./addToAxisSide";
import { changeAxisKind } from "./changeAxisKind";
import { duplicateQuestion } from "./duplicateQuestion";
import { moveListItem } from "./moveListItem";
import { removeAnswer } from "./removeAnswer";
import { removeListItem } from "./removeListItem";
import { setAnswerWeight } from "./setAnswerWeight";

// A seeded generator, so a failing sequence can be replayed from its seed.
const createRandom = (seed: number) => {
  let state = seed;

  return (count: number): number => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;

    return state % count;
  };
};

const pick = <Item>(
  items: readonly Item[],
  random: (count: number) => number,
): Item | undefined =>
  items.length === 0 ? undefined : items[random(items.length)];

const createIdFactory = () => {
  let next = 0;

  return () =>
    `00000000-0000-4000-9000-${(next += 1).toString(16).padStart(12, "0")}`;
};

const applyRandom = (
  draft: QuizDraft,
  random: (count: number) => number,
  createId: () => string,
): QuizDraft => {
  const orientation = pick(draft.orientations, random);
  const question = pick(draft.questions, random);
  const answer = question && pick(question.answers, random);
  const axis = pick(draft.axes, random);
  const step = random(10);

  switch (step) {
    case 0: {
      return addListItem(draft, "orientations", {
        id: createId(),
        kind: "idea",
        linkedOrientationIds: [],
        config: [],
        copies: [],
      });
    }
    case 1: {
      return orientation
        ? removeListItem(draft, "orientations", orientation.id)
        : draft;
    }
    case 2: {
      return question ? duplicateQuestion(draft, question.id, createId) : draft;
    }
    case 3: {
      return question && answer && orientation
        ? addAnswerEffect(draft, question.id, answer.id, orientation.id)
        : draft;
    }
    case 4: {
      return question && answer
        ? setAnswerWeight(draft, question.id, answer.id, 1 + random(4))
        : draft;
    }
    case 5: {
      return axis && orientation
        ? addToAxisSide(
            draft,
            axis.id,
            random(2) ? "start" : "end",
            orientation.id,
          )
        : draft;
    }
    case 6: {
      return axis
        ? changeAxisKind(
            draft,
            axis.id,
            pick(["regular", "compass_x", "compass_y"], random) ?? "regular",
          )
        : draft;
    }
    case 7: {
      return question && answer
        ? removeAnswer(draft, question.id, answer.id)
        : draft;
    }
    case 8: {
      return addListItem(
        draft,
        "categories",
        { id: createId(), config: [], copies: [] },
        random(3),
      );
    }
    default: {
      return question
        ? moveListItem(draft, "questions", question.id, random(5))
        : draft;
    }
  }
};

describe("operations on a quiz draft", () => {
  describe("given 200 random sequences of 40 operations", () => {
    it("always leave a draft that reads with no repairs", () => {
      for (let seed = 1; seed <= 200; seed += 1) {
        const random = createRandom(seed);
        const createId = createIdFactory();
        let draft = createTestDraft();

        for (let step = 0; step < 40; step += 1) {
          draft = applyRandom(draft, random, createId);
        }

        expect({ seed, result: readQuizDraft(draft) }).toEqual({
          seed,
          result: { ok: true, draft, notices: [] },
        });
      }
    });

    it("never change the draft they were given", () => {
      const random = createRandom(7);
      const createId = createIdFactory();
      const draft = createTestDraft();
      const snapshot = structuredClone(draft);

      for (let step = 0; step < 40; step += 1) {
        applyRandom(draft, random, createId);
      }

      expect(draft).toEqual(snapshot);
    });
  });
});
