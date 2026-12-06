import { describe, expect, it } from "vitest";

import type { DraftCopyPart, QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { copyDraftParts } from "./copyDraftParts";

const NEW_ID = "00000000-0000-4000-8000-0000000000aa";
const NOW = new Date("2026-12-05T12:00:00.000Z");
const SECOND_QUESTION = "00000000-0000-4000-8000-0000000000d2";
const THIRD_QUESTION = "00000000-0000-4000-8000-0000000000d3";
const BANNER_ASSET = "00000000-0000-4000-8000-0000000000b9";

const ALL: DraftCopyPart[] = [
  "questions",
  "categories",
  "orientations",
  "axes",
  "resultModules",
];

const createCounter = () => {
  let next = 0;

  return () =>
    `00000000-0000-4000-8000-${String((next += 1)).padStart(12, "0")}`;
};

// The test draft with a linked orientation, an uncategorised question, a
// third question and a banner, so every branch has something to act on.
const createSource = (): QuizDraft => {
  const draft = createTestDraft();
  const [first] = draft.questions;

  draft.orientations[0].linkedOrientationIds = [ORIENTATION_B];
  draft.questions = [
    first,
    { ...first, id: SECOND_QUESTION, position: 1, categoryId: null },
    { ...first, id: THIRD_QUESTION, position: 2 },
  ];
  draft.copies.push({ key: "description", lang: "pl", value: "Opis" });
  draft.copies.push({ key: "other", lang: "pl", value: "Reszta" });
  draft.assets = [
    {
      id: BANNER_ASSET,
      mime: "image/png",
      width: 1,
      height: 1,
      uri: `local:${BANNER_ASSET}`,
    },
  ];
  draft.config = [
    { key: "image.banner", value: BANNER_ASSET },
    { key: "theme", value: "dark" },
  ];

  return draft;
};

const copy = (
  parts: DraftCopyPart[],
  options: { title?: string; questionIds?: string[]; source?: QuizDraft } = {},
) =>
  copyDraftParts(options.source ?? createSource(), {
    id: NEW_ID,
    title: options.title ?? "Nowy",
    parts: new Set(parts),
    questionIds: options.questionIds,
    now: NOW,
    createId: createCounter(),
  });

describe("copyDraftParts()", () => {
  describe("given every list part", () => {
    it("makes a new draft at revision 0 that points back at its source", () => {
      const draft = copy(ALL);

      expect(draft.id).toBe(NEW_ID);
      expect(draft.revision).toBe(0);
      expect(draft.status).toBe("draft");
      expect(draft.source).toEqual({
        kind: "copy",
        ref: createTestDraft().id,
        importedAt: NOW.toISOString(),
      });
      expect(draft.languages).toEqual(createTestDraft().languages);
    });

    it("gives every copied entity a new id, none repeated", () => {
      const draft = copy(ALL);
      const oldIds = new Set([
        ORIENTATION_A,
        ORIENTATION_B,
        CATEGORY_ID,
        QUESTION_ID,
        AXIS_ID,
        MODULE_ID,
      ]);
      const newIds = [
        ...draft.orientations,
        ...draft.categories,
        ...draft.questions,
        ...draft.axes,
        ...draft.resultModules,
        ...draft.questions.flatMap(({ answers }) => answers),
      ].map(({ id }) => id);

      expect(newIds.some((id) => oldIds.has(id))).toBe(false);
      expect(new Set(newIds).size).toBe(newIds.length);
    });

    it("makes references follow the new ids", () => {
      const draft = copy(ALL);
      const [a, b] = draft.orientations;
      const [question] = draft.questions;
      const [axis] = draft.axes;
      const [module] = draft.resultModules;

      expect(question.categoryId).toBe(draft.categories[0].id);
      expect(question.answers[0].effects).toEqual([
        { orientationId: a.id, weight: 2 },
      ]);
      expect(axis.categoryId).toBe(draft.categories[0].id);
      expect(axis.sides).toEqual({ start: [a.id], end: [b.id] });
      expect(module.orientationIds).toEqual([a.id, b.id]);
    });

    it("remaps linked orientations", () => {
      const draft = copy(ALL);

      expect(draft.orientations[0].linkedOrientationIds).toEqual([
        draft.orientations[1].id,
      ]);
    });

    it("keeps an uncategorised question uncategorised", () => {
      expect(copy(ALL).questions[1].categoryId).toBeNull();
    });
  });

  describe("given no description part", () => {
    it("copies no description, image settings or assets", () => {
      const draft = copy(ALL);

      expect(draft.config).toEqual([]);
      expect(draft.assets).toEqual([]);
      expect(draft.copies.map(({ key }) => key)).toEqual(["title"]);
    });
  });

  describe("given the description part", () => {
    it("copies the description, the image settings and the assets", () => {
      const source = createSource();
      const draft = copy(["description"], { source });

      expect(draft.copies.map(({ key }) => key)).toEqual([
        "title",
        "description",
      ]);
      expect(draft.config).toEqual([source.config[0]]);
      expect(draft.assets).toEqual(source.assets);
      expect(draft.questions).toEqual([]);
    });
  });

  describe("given a title", () => {
    it("writes it in the default language of the source", () => {
      expect(copy([], { title: "Moje miasto" }).copies).toEqual([
        { key: "title", lang: "pl", value: "Moje miasto" },
      ]);
    });
  });

  describe("given a blank title", () => {
    it("writes no title", () => {
      expect(copy([], { title: "   " }).copies).toEqual([]);
    });
  });

  describe("given questions without their orientations", () => {
    it("drops their effects", () => {
      const draft = copy(["questions", "categories"]);

      expect(draft.orientations).toEqual([]);
      expect(draft.questions[0].answers.map(({ effects }) => effects)).toEqual([
        [],
        [],
      ]);
    });
  });

  describe("given questions without their categories", () => {
    it("leaves them with no category", () => {
      const draft = copy(["questions"]);

      expect(draft.questions.map(({ categoryId }) => categoryId)).toEqual([
        null,
        null,
        null,
      ]);
    });
  });

  describe("given axes without their categories or orientations", () => {
    it("drops the category and empties the sides", () => {
      const [axis] = copy(["axes"]).axes;

      expect(axis.categoryId).toBeNull();
      expect(axis.sides).toEqual({ start: [], end: [] });
    });
  });

  describe("given modules without orientations or axes", () => {
    it("keeps only the ones that were copied", () => {
      const source = createSource();

      source.resultModules[0].axisIds = [AXIS_ID];

      const withAxes = copy(["resultModules", "axes"], { source });
      const [module] = withAxes.resultModules;

      expect(module.orientationIds).toEqual([]);
      expect(module.axisIds).toEqual([withAxes.axes[0].id]);
      expect(
        copy(["resultModules"], { source }).resultModules[0].axisIds,
      ).toEqual([]);
    });
  });

  describe("given picked questions", () => {
    it("copies only those and renumbers their positions", () => {
      const draft = copy(["questions"], {
        questionIds: [SECOND_QUESTION, THIRD_QUESTION],
      });

      expect(draft.questions.map(({ position }) => position)).toEqual([0, 1]);
      expect(draft.questions).toHaveLength(2);
    });

    it("copies none when none is picked", () => {
      expect(copy(["questions"], { questionIds: [] }).questions).toEqual([]);
    });
  });

  describe("given no time and no id factory", () => {
    it("stamps the import with the current time and uses random ids", () => {
      const draft = copyDraftParts(createSource(), {
        id: NEW_ID,
        title: "",
        parts: new Set(ALL),
      });

      expect(Number.isNaN(Date.parse(draft.source?.importedAt ?? ""))).toBe(
        false,
      );
      expect(draft.questions[0].id).toMatch(/^[0-9a-f-]{36}$/);
      expect(draft.questions[0].id).not.toBe(QUESTION_ID);
    });
  });
});
