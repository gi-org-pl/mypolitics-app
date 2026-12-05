import { describe, expect, it } from "vitest";

import { MOCK_IDS } from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";

import { MOCK_SECTION_IDS, quizBundle } from "./quizBundle.fixtures";
import { toMockSectionReplies } from "./toMockSectionReplies";

describe("toMockSectionReplies", () => {
  describe("given the result sections of a bundle and a language", () => {
    it("is each section as the API sends it, with its texts in that language", () => {
      expect(
        toMockSectionReplies(quizBundle.resultSections, MOCK_IDS.survey, "en"),
      ).toEqual([
        {
          id: MOCK_SECTION_IDS[0],
          type: "header",
          position: 0,
          column: "start",
          orientationIds: [MOCK_IDS.left, MOCK_IDS.right],
          axisIds: [],
          config: [],
          copies: [{ key: "label.link", value: "Programme" }],
        },
        {
          id: MOCK_SECTION_IDS[1],
          type: "single_axis",
          position: 1,
          column: "end",
          orientationIds: [],
          axisIds: [MOCK_IDS.axis],
          config: [{ key: "marker", value: 50 }],
          copies: [{ key: "description", value: "Axis" }],
        },
      ]);
    });
  });

  describe("given a section that leaves out what it may", () => {
    it("has the defaults of the API", () => {
      expect(
        toMockSectionReplies(
          [{ type: "traits", position: 2 }],
          MOCK_IDS.survey,
          "pl",
        ),
      ).toEqual([
        {
          id: MOCK_SECTION_IDS[0],
          type: "traits",
          position: 2,
          column: "start",
          orientationIds: [],
          axisIds: [],
          config: [],
          copies: [],
        },
      ]);
    });
  });

  describe("given a text that is not written in the language asked for", () => {
    it("leaves it out, as the API does", () => {
      expect(
        toMockSectionReplies(
          [
            {
              type: "archetype",
              position: 0,
              copies: [
                { key: "title", value: { pl: "Tożsamość" } },
                { key: "description", value: { pl: "Opis", en: "About" } },
              ],
            },
          ],
          MOCK_IDS.survey,
          "en",
        )[0].copies,
      ).toEqual([{ key: "description", value: "About" }]);
    });
  });
});
