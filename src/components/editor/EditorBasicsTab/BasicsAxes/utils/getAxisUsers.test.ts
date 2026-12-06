import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { getAxisUsers } from "./getAxisUsers";

const module = createTestDraft().resultModules[0];

const draft: QuizDraft = {
  ...createTestDraft(),
  resultModules: [
    { ...module, type: "nolan_chart", axisIds: [AXIS_ID] },
    {
      ...module,
      id: "m2",
      type: "multi_axis",
      axisIds: [AXIS_ID],
      values: [{ key: "title", value: { pl: "Twoje osie" } }],
    },
    { ...module, id: "m3", type: "single_axis", axisIds: ["other"] },
  ],
};

describe("getAxisUsers()", () => {
  describe("given modules that show the axis", () => {
    it("names them by their titles, or by their types", () => {
      expect(getAxisUsers(draft, AXIS_ID, i18n)).toEqual([
        "Kompas",
        "Twoje osie",
      ]);
    });
  });

  describe("given an axis no module shows", () => {
    it("names nothing", () => {
      expect(getAxisUsers(draft, "unused", i18n)).toEqual([]);
    });
  });
});
