import { describe, expect, it } from "vitest";

import type { SurveyPayload } from "@/types/survey-publish";

import { toSavablePayload } from "./toSavablePayload";

const question = (
  draftId: string,
  text: string,
  answers: string[] = ["Tak"],
  categoryId?: string,
): SurveyPayload["questions"][number] => ({
  draftId,
  request: {
    ...(categoryId === undefined ? {} : { categoryId }),
    text: { pl: text, en: text },
    answerType: "ONE_OF_MANY",
    possibleAnswers: answers.map((answer) => ({
      text: { pl: answer, en: answer },
      type: "CUSTOM",
      weight: 1,
      orientationIds: ["o1", "o2"],
    })),
  },
});

const payload = (overrides: Partial<SurveyPayload> = {}): SurveyPayload => ({
  fields: {
    title: { pl: "Tytuł", en: "Tytuł" },
    description: { pl: "Opis", en: "Opis" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 1,
    supportedLanguages: ["pl", "en"],
    defaultLanguage: "pl",
  },
  categories: [{ id: "c1", name: { pl: "{}" }, weight: 1, isHidden: false }],
  orientations: [
    {
      id: "o1",
      type: "IDEOLOGY",
      generalName: { pl: "{}" },
      description: { pl: "{}" },
      color: "#000000",
      isHidden: false,
      isOfficial: false,
      linkedOrientations: [],
    },
  ],
  questions: [question("q1", "Pytanie")],
  axes: [],
  sections: [],
  ...overrides,
});

const untitled = (overrides: Partial<SurveyPayload> = {}) => {
  const base = payload(overrides);

  return {
    ...base,
    fields: {
      ...base.fields,
      title: { pl: " ", en: " " },
      description: { pl: "", en: "" },
    },
  };
};

describe("toSavablePayload()", () => {
  describe("given a draft the API can hold as it is", () => {
    it("keeps the payload of a send", () => {
      expect(toSavablePayload(payload())).toEqual(payload());
    });
  });

  describe("given a draft without a title", () => {
    it("keeps nothing while the account has no copy", () => {
      expect(toSavablePayload(untitled())).toBeUndefined();
      expect(toSavablePayload(untitled(), null)).toBeUndefined();
    });

    it("keeps the title and the description the account has", () => {
      const sent = payload();

      expect(toSavablePayload(untitled(), sent)?.fields).toEqual({
        ...untitled().fields,
        title: sent.fields.title,
        description: sent.fields.description,
      });
    });
  });

  describe("given a question with an empty text", () => {
    it.each([
      ["its own", question("q2", "")],
      ["an answer's", question("q2", "Pytanie 2", ["Tak", " "])],
    ])("leaves it out when it has %s and the account has none", (_, blank) => {
      expect(
        toSavablePayload(payload({ questions: [question("q1", "A"), blank] }))
          ?.questions,
      ).toEqual([question("q1", "A")]);
    });

    it("keeps the version the account has, pointing only at what the draft still has", () => {
      const sent = payload({
        questions: [question("q1", "Stare", ["Tak"], "c-gone")],
      });

      expect(
        toSavablePayload(payload({ questions: [question("q1", "")] }), sent)
          ?.questions,
      ).toEqual([
        {
          draftId: "q1",
          request: {
            text: { pl: "Stare", en: "Stare" },
            answerType: "ONE_OF_MANY",
            possibleAnswers: [
              {
                text: { pl: "Tak", en: "Tak" },
                type: "CUSTOM",
                weight: 1,
                orientationIds: ["o1"],
              },
            ],
          },
        },
      ]);
    });

    it("keeps the category of the kept version while the draft has it", () => {
      const sent = payload({ questions: [question("q1", "Stare", [], "c1")] });

      expect(
        toSavablePayload(payload({ questions: [question("q1", "")] }), sent)
          ?.questions[0].request.categoryId,
      ).toBe("c1");
    });
  });

  describe("given an axis that repeats an orientation", () => {
    it("keeps the orientation once", () => {
      const axis: SurveyPayload["axes"][number] = {
        id: "a1",
        type: "compass_x_axis",
        name: { pl: "{}" },
        description: "{}",
        isMain: false,
        positiveOrientations: ["o1", "o2", "o1"],
        negativeOrientations: ["o2", "o3", "o3"],
      };

      expect(toSavablePayload(payload({ axes: [axis] }))?.axes).toEqual([
        {
          ...axis,
          positiveOrientations: ["o1", "o2"],
          negativeOrientations: ["o3"],
        },
      ]);
    });
  });

  describe("given more result modules than the API takes", () => {
    it("keeps the first ones", () => {
      const sections = Array.from({ length: 51 }, (_, position) => ({
        moduleId: `m${position}`,
        request: {
          type: "traits",
          position,
          column: "main",
          orientationIds: [],
          axisIds: [],
        },
      }));

      expect(toSavablePayload(payload({ sections }))?.sections).toEqual(
        sections.slice(0, 50),
      );
    });
  });
});
