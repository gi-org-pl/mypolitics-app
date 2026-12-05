import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";

import {
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { readQuizDraft } from "./readQuizDraft";

const UNKNOWN_ID = "00000000-0000-4000-8000-00000000ffff";

const readDraft = (draft: unknown) => {
  const result = readQuizDraft(draft);

  if (!result.ok) {
    throw new Error(`Expected a draft, got ${result.error}`);
  }

  return result;
};

const withDraft = (change: (draft: QuizDraft) => void): QuizDraft => {
  const draft = createTestDraft();

  change(draft);

  return draft;
};

describe("readQuizDraft()", () => {
  describe("given a clean draft", () => {
    it("returns it unchanged with no notices", () => {
      const result = readDraft(createTestDraft());

      expect(result.draft).toEqual(createTestDraft());
      expect(result.notices).toEqual([]);
    });
  });

  describe("given something without a schema version", () => {
    it("refuses it as not a draft", () => {
      expect(readQuizDraft({ id: "x" })).toEqual({
        ok: false,
        error: "not-a-draft",
      });
      expect(readQuizDraft(null)).toEqual({ ok: false, error: "not-a-draft" });
      expect(readQuizDraft({ schemaVersion: "1" })).toEqual({
        ok: false,
        error: "not-a-draft",
      });
    });
  });

  describe("given another schema version", () => {
    it("refuses it with the version, for the migrations to handle", () => {
      expect(readQuizDraft({ ...createTestDraft(), schemaVersion: 2 })).toEqual(
        {
          ok: false,
          error: "version",
          version: 2,
        },
      );
    });
  });

  describe("given a document of the right version with a broken shape", () => {
    it("refuses it as not a draft", () => {
      expect(
        readQuizDraft({ ...createTestDraft(), orientations: "none" }),
      ).toEqual({ ok: false, error: "not-a-draft" });
    });
  });

  describe("given an identifier in upper case", () => {
    it("refuses it as not a draft", () => {
      expect(
        readQuizDraft({
          ...createTestDraft(),
          id: ORIENTATION_A.toUpperCase(),
        }),
      ).toEqual({ ok: false, error: "not-a-draft" });
    });
  });

  describe("given a default language outside the supported ones", () => {
    it("refuses it as not a draft", () => {
      const draft = withDraft((each) => {
        each.languages.default = "en";
      });

      expect(readQuizDraft(draft)).toEqual({ ok: false, error: "not-a-draft" });
    });
  });

  describe("given two entities with the same identifier", () => {
    it("refuses the document", () => {
      const draft = withDraft((each) => {
        each.categories[0].id = ORIENTATION_A;
      });

      expect(readQuizDraft(draft)).toEqual({
        ok: false,
        error: "duplicate-id",
      });
    });

    it("refuses an asset that shares an identifier too", () => {
      const draft = withDraft((each) => {
        each.assets.push({
          id: ORIENTATION_B,
          mime: "image/png",
          width: 1200,
          height: 630,
          uri: "local:banner",
        });
      });

      expect(readQuizDraft(draft)).toEqual({
        ok: false,
        error: "duplicate-id",
      });
    });
  });

  describe("given references to identifiers the draft does not have", () => {
    it("drops each of them and reports where", () => {
      const draft = withDraft((each) => {
        each.orientations[0].linkedOrientationIds = [UNKNOWN_ID];
        each.questions[0].categoryId = UNKNOWN_ID;
        each.questions[0].answers[0].effects.push({
          orientationId: UNKNOWN_ID,
          weight: 1,
        });
        each.axes[0].sides.end.push(UNKNOWN_ID);
        each.resultModules[0].axisIds = [UNKNOWN_ID];
      });

      const { draft: read, notices } = readDraft(draft);

      expect(read.orientations[0].linkedOrientationIds).toEqual([]);
      expect(read.questions[0].categoryId).toBeNull();
      expect(read.questions[0].answers[0].effects).toEqual([
        { orientationId: ORIENTATION_A, weight: 2 },
      ]);
      expect(read.axes[0].sides.end).toEqual([ORIENTATION_B]);
      expect(read.resultModules[0].axisIds).toEqual([]);
      expect(notices).toEqual([
        {
          code: "reference-dropped",
          path: "orientations.0.linkedOrientationIds.0",
        },
        { code: "reference-dropped", path: "questions.0.categoryId" },
        { code: "reference-dropped", path: "questions.0.answers.0.effects.1" },
        { code: "reference-dropped", path: "axes.0.sides.end.1" },
        { code: "reference-dropped", path: "resultModules.0.axisIds.0" },
      ]);
    });
  });

  describe("given an axis in a category the draft does not have", () => {
    it("drops the category of the axis", () => {
      const draft = withDraft((each) => {
        each.axes[0].categoryId = UNKNOWN_ID;
      });

      expect(readDraft(draft).draft.axes[0].categoryId).toBeNull();
    });
  });

  describe("given a module pointing at an unknown orientation", () => {
    it("drops that orientation from the module", () => {
      const draft = withDraft((each) => {
        each.resultModules[0].orientationIds.push(UNKNOWN_ID);
      });

      expect(readDraft(draft).draft.resultModules[0].orientationIds).toEqual([
        ORIENTATION_A,
        ORIENTATION_B,
      ]);
    });
  });

  describe("given effects with a weight of zero or below", () => {
    it("drops those effects and reports them", () => {
      const draft = withDraft((each) => {
        each.questions[0].answers[0].effects = [
          { orientationId: ORIENTATION_A, weight: 0 },
          { orientationId: ORIENTATION_B, weight: -1 },
        ];
      });

      const { draft: read, notices } = readDraft(draft);

      expect(read.questions[0].answers[0].effects).toEqual([]);
      expect(notices.map(({ code }) => code)).toEqual([
        "effect-dropped",
        "effect-dropped",
      ]);
    });
  });

  describe("given a positive weight outside the editor's presets", () => {
    it("keeps it exactly", () => {
      const draft = withDraft((each) => {
        each.questions[0].answers[0].effects[0].weight = 6;
        each.categories[0].config = [{ key: "importance", value: 1.25 }];
      });

      const { draft: read, notices } = readDraft(draft);

      expect(read.questions[0].answers[0].effects[0].weight).toBe(6);
      expect(read.categories[0].config).toEqual([
        { key: "importance", value: 1.25 },
      ]);
      expect(notices).toEqual([]);
    });
  });

  describe("given duplicated or unordered positions", () => {
    it("sorts by position and renumbers from 0", () => {
      const draft = withDraft((each) => {
        each.orientations[0].position = 5;
        each.orientations[1].position = 5;
        each.questions[0].answers[0].position = 3;
      });

      const { draft: read, notices } = readDraft(draft);

      expect(
        read.orientations.map(({ id, position }) => [id, position]),
      ).toEqual([
        [ORIENTATION_A, 0],
        [ORIENTATION_B, 1],
      ]);
      expect(read.questions[0].answers.map(({ id }) => id)[1]).toBe(
        ANSWER_SCALE,
      );
      expect(notices).toEqual([
        { code: "positions-renumbered", path: "orientations" },
        { code: "positions-renumbered", path: "questions.0.answers" },
      ]);
    });
  });

  describe("given a copy in a language the quiz does not support", () => {
    it("keeps it", () => {
      const draft = withDraft((each) => {
        each.orientations[0].copies.push({
          key: "name",
          lang: "de",
          value: "X",
        });
      });

      expect(readDraft(draft).draft.orientations[0].copies).toHaveLength(2);
    });
  });

  describe("given a regular axis with two orientations on a side", () => {
    it("keeps it, for validation to flag", () => {
      const draft = withDraft((each) => {
        each.axes[0].sides.start.push(ORIENTATION_B);
      });

      expect(readDraft(draft).draft.axes[0].sides.start).toEqual([
        ORIENTATION_A,
        ORIENTATION_B,
      ]);
    });
  });

  describe("given keys the tables do not know", () => {
    it("keeps them and reports each one", () => {
      const draft = withDraft((each) => {
        each.config.push({ key: "theme", value: "dark" });
        each.categories[0].copies.push({
          key: "motto",
          lang: "pl",
          value: "-",
        });
        each.questions[0].config.push({ key: "timer", value: 30 });
        each.questions[0].answers[1].config.push({ key: "icon", value: "x" });
        each.axes[0].config.push({ key: "flip", value: true });
        each.orientations[1].config.push({ key: "badge", value: "x" });
      });

      const { draft: read, notices } = readDraft(draft);

      expect(read.config).toEqual([{ key: "theme", value: "dark" }]);
      expect(notices).toEqual([
        { code: "unknown-key", path: "quiz.theme" },
        { code: "unknown-key", path: "orientations.1.badge" },
        { code: "unknown-key", path: "categories.0.motto" },
        { code: "unknown-key", path: "questions.0.timer" },
        { code: "unknown-key", path: "questions.0.answers.1.icon" },
        { code: "unknown-key", path: "axes.0.flip" },
      ]);
    });
  });

  describe("given an effect whose weight is not a number", () => {
    it("refuses the document as not a draft", () => {
      const draft = withDraft((each) => {
        Object.assign(each.questions[0].answers[0].effects[0], { weight: "2" });
      });

      expect(readQuizDraft(draft)).toEqual({ ok: false, error: "not-a-draft" });
    });
  });

  describe("given an answer without a step", () => {
    it("reads it as a custom answer and keeps it", () => {
      const { draft } = readDraft(createTestDraft());

      expect(draft.questions[0].answers[1].config).toEqual([]);
    });
  });

  describe("given an asset address that is neither local nor https", () => {
    it("refuses the document as not a draft", () => {
      const draft = withDraft((each) => {
        each.assets.push({
          id: CATEGORY_ID.replace("c1", "c9"),
          mime: "image/png",
          width: 10,
          height: 10,
          uri: "http://example.org/a.png",
        });
      });

      expect(readQuizDraft(draft)).toEqual({ ok: false, error: "not-a-draft" });
    });
  });

  describe("given an axis that keeps its known references", () => {
    it("leaves it as it is", () => {
      expect(readDraft(createTestDraft()).draft.axes[0].id).toBe(AXIS_ID);
    });
  });
});
