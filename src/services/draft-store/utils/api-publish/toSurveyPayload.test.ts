import { describe, expect, it } from "vitest";
import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { surveyToQuizDraft } from "@/services/draft-store/utils/api-import/surveyToQuizDraft";
import type {
  AnswerDraft,
  ConfigPair,
  Copy,
  QuizDraft,
} from "@/types/quiz-draft";
import { type Survey, SurveyLoadStatus } from "@/types/survey";
import type {
  ApiCopyEntry,
  ApiLanguage,
  SurveyApiFeatures,
  SurveyPayload,
} from "@/types/survey-publish";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toSurveyPayload } from "./toSurveyPayload";

const id = (suffix: string) =>
  `00000000-0000-4000-8000-${suffix.padStart(12, "0")}`;

const O1 = id("a1");
const O2 = id("a2");
const O3 = id("a3");
const C1 = id("c1");
const C2 = id("c2");
const Q1 = id("d1");
const Q2 = id("d2");
const X1 = id("f1");
const X2 = id("f2");
const X3 = id("f3");
const M1 = id("101");
const M2 = id("102");

const copies = (key: string, pl: string, en: string): Copy[] => [
  { key, lang: "pl", value: pl },
  { key, lang: "en", value: en },
];

const answer = (
  suffix: string,
  position: number,
  config: ConfigPair[],
  texts: [string, string],
  effects: AnswerDraft["effects"],
): AnswerDraft => ({
  id: id(suffix),
  position,
  effects,
  config,
  copies: copies("text", ...texts),
});

// A quiz that uses every part the API can hold, in two languages.
const draft: QuizDraft = {
  schemaVersion: 1,
  id: id("1"),
  revision: 3,
  status: "draft",
  languages: { default: "pl", supported: ["pl", "en"] },
  config: [{ key: "averageFinishTime", value: 12 }],
  copies: [
    ...copies("title", "Jaki jesteś?", "Who are you?"),
    { key: "description", lang: "pl", value: "Opis quizu" },
  ],
  assets: [],
  orientations: [
    {
      id: O1,
      kind: "organisation",
      position: 0,
      linkedOrientationIds: [O2],
      config: [
        { key: "color", value: "#4E8EAC" },
        { key: "website", value: "https://partia.example.com" },
        { key: "image.m", value: "https://cdn.example.com/m.png" },
        { key: "image.f", value: "https://cdn.example.com/f.png" },
        { key: "hidden", value: true },
      ],
      copies: [
        ...copies("name.m", "Kandydat", "Candidate (m)"),
        ...copies("name.f", "Kandydatka", "Candidate (f)"),
        ...copies("description", "Krótko", "Short"),
        ...copies("fullDescription", "Długo", "Long"),
        ...copies("slogan", "Naprzód", "Forward"),
        ...copies("explanation", "Bo tak", "Because"),
      ],
    },
    {
      id: O2,
      kind: "idea",
      position: 1,
      linkedOrientationIds: [],
      config: [
        { key: "color", value: "#CC6F6F" },
        { key: "image", value: "https://cdn.example.com/idea.png" },
      ],
      copies: [
        ...copies("name", "Liberalizm", "Liberalism"),
        ...copies("description", "Wolność", "Freedom"),
      ],
    },
    {
      id: O3,
      kind: "pole",
      position: 2,
      linkedOrientationIds: [],
      config: [
        { key: "color", value: "#6FCC7E" },
        { key: "icon", value: "fa-mountain" },
      ],
      copies: [
        ...copies("name", "Góra", "Top"),
        ...copies("description", "Biegun", "Pole"),
      ],
    },
  ],
  categories: [
    {
      id: C1,
      position: 0,
      config: [
        { key: "importance", value: 2 },
        { key: "hidden", value: true },
      ],
      copies: copies("name", "Gospodarka", "Economy"),
    },
    {
      id: C2,
      position: 1,
      config: [{ key: "importance", value: 0.5 }],
      copies: copies("name", "Kultura", "Culture"),
    },
  ],
  questions: [
    {
      id: Q1,
      kind: "single",
      position: 0,
      categoryId: C1,
      config: [],
      copies: [
        ...copies("text", "Podatki?", "Taxes?"),
        ...copies("explanation", "Wyjaśnienie", "Explanation"),
      ],
      answers: [
        answer(
          "e1",
          0,
          [
            { key: "step", value: "agree_strongly" },
            { key: "weight", value: 2 },
          ],
          ["Zdecydowanie się zgadzam", "I strongly agree"],
          [{ orientationId: O1, weight: 2 }],
        ),
        answer(
          "e2",
          1,
          [
            { key: "step", value: "agree" },
            { key: "weight", value: 1 },
          ],
          ["Zgadzam się", "I agree"],
          [{ orientationId: O1, weight: 1 }],
        ),
        answer(
          "e3",
          2,
          [
            { key: "step", value: "disagree" },
            { key: "weight", value: 1 },
          ],
          ["Nie zgadzam się", "I disagree"],
          [{ orientationId: O2, weight: 1 }],
        ),
        answer(
          "e4",
          3,
          [
            { key: "step", value: "disagree_strongly" },
            { key: "weight", value: 2 },
          ],
          ["Zdecydowanie się nie zgadzam", "I strongly disagree"],
          [
            { orientationId: O2, weight: 2 },
            { orientationId: O3, weight: 2 },
          ],
        ),
      ],
    },
    {
      id: Q2,
      kind: "single",
      position: 1,
      categoryId: C2,
      config: [],
      copies: copies("text", "Kino czy teatr?", "Cinema or theatre?"),
      answers: [
        answer(
          "e5",
          0,
          [{ key: "weight", value: 3 }],
          ["Kino", "Cinema"],
          [{ orientationId: O3, weight: 3 }],
        ),
        answer(
          "e6",
          1,
          [{ key: "weight", value: 1 }],
          ["Teatr", "Theatre"],
          [],
        ),
      ],
    },
  ],
  axes: [
    {
      id: X1,
      kind: "regular",
      position: 0,
      categoryId: C1,
      sides: { start: [O1], end: [O2] },
      config: [{ key: "groupLead", value: true }],
      copies: [
        { key: "name", lang: "pl", value: "Rynek" },
        { key: "name", lang: "en", value: "Market" },
        { key: "description", lang: "pl", value: "Państwo czy rynek" },
      ],
    },
    {
      id: X2,
      kind: "compass_x",
      position: 1,
      categoryId: null,
      sides: { start: [O1], end: [O2, O3] },
      config: [],
      copies: [
        { key: "name", lang: "pl", value: "Lewo-prawo" },
        { key: "description", lang: "pl", value: "Oś pozioma" },
      ],
    },
    {
      id: X3,
      kind: "compass_y",
      position: 2,
      categoryId: C2,
      sides: { start: [O2], end: [O3] },
      config: [],
      copies: [
        { key: "name", lang: "pl", value: "Góra-dół" },
        { key: "description", lang: "pl", value: "Oś pionowa" },
      ],
    },
  ],
  resultModules: [
    {
      id: M1,
      type: "header",
      position: 0,
      column: "start",
      orientationIds: [O1, O2],
      axisIds: [],
      values: [
        { key: "lowMatch", value: "named" },
        { key: "label.link", value: { pl: "Strona", en: "Website" } },
        { key: "description", value: "Wspólny" },
      ],
    },
    {
      id: M2,
      type: "nolan_chart",
      position: 1,
      column: "end",
      orientationIds: [],
      axisIds: [X2, X3],
      values: [
        { key: "color.topLeft", value: "#FF0000" },
        { key: "marker", value: 40 },
        { key: "label.centre", value: { pl: "Środek", en: "Centre" } },
      ],
    },
  ],
};

const FULL: SurveyApiFeatures = { orientationTypes: true, editorKeys: true };
const BASE = NO_SURVEY_API_FEATURES;

// A list of texts in one language: a key without a text in it is left out.
const inLanguage = (copies: ApiCopyEntry[] | undefined, lang: ApiLanguage) =>
  copies?.flatMap(({ key, value }) =>
    value[lang] === undefined ? [] : [{ key, value: value[lang] }],
  );

// Whether a text of the payload is JSON packed into a string.
const hasPackedText = (payload: SurveyPayload) =>
  JSON.stringify(payload).includes('"{\\"');

// What GET /survey?lang and its result sections send for one language, as the
// API would build them from the payload. The API makes its own answer ids;
// here they are the draft's, so the read-back can be compared.
const toApiReply = (
  payload: SurveyPayload,
  source: QuizDraft,
  lang: ApiLanguage,
) => ({
  survey: {
    title: payload.fields.title[lang],
    type: payload.fields.type,
    averageFinishTime: payload.fields.averageFinishTime,
    defaultLanguage: payload.fields.defaultLanguage,
    supportedLanguages: payload.fields.supportedLanguages,
    orientations: payload.orientations.map((orientation) => ({
      ...orientation,
      generalName: orientation.generalName[lang],
      description: orientation.description[lang],
      explanation: orientation.explanation?.[lang],
      copies: inLanguage(orientation.copies, lang),
    })),
    categories: payload.categories.map((category) => ({
      ...category,
      name: category.name[lang],
      copies: inLanguage(category.copies, lang),
    })),
    axis: payload.axes.map((axis) => ({
      ...axis,
      copies: inLanguage(axis.copies, lang),
    })),
    questions: payload.questions.map(({ draftId, request }) => {
      const answers =
        source.questions.find((question) => question.id === draftId)?.answers ??
        [];

      return {
        ...request,
        id: draftId,
        status: "LIVE",
        text: request.text[lang],
        explanation: request.explanation?.[lang],
        copies: inLanguage(request.copies, lang),
        possibleAnswers: request.possibleAnswers.map((each, index) => ({
          ...each,
          id: answers[index].id,
          text: each.text[lang],
          copies: inLanguage(each.copies, lang),
        })),
      };
    }),
  },
  sections: payload.sections.map(({ moduleId, request }) => ({
    ...request,
    id: moduleId,
    copies: request.copies?.map(({ key, value }) => ({
      key,
      value: value[lang],
    })),
  })),
});

const readBack = (payload: SurveyPayload, source: QuizDraft): QuizDraft => {
  const byLanguage: Record<string, Survey> = {};

  for (const lang of payload.fields.supportedLanguages) {
    const reply = toApiReply(payload, source, lang);
    const result = readSurvey(reply.survey, reply.sections, source.id, lang);

    if (result.status !== SurveyLoadStatus.Ready) throw new Error(lang);
    byLanguage[lang] = result.survey;
  }

  return surveyToQuizDraft(
    byLanguage,
    payload.fields.defaultLanguage,
    new Date(0),
  );
};

const byKey = <Item extends { key: string; lang?: string }>(
  items: readonly Item[],
) =>
  [...items].sort((a, b) =>
    `${a.key}|${a.lang ?? ""}`.localeCompare(`${b.key}|${b.lang ?? ""}`),
  );

const sorted = <Item extends { config: ConfigPair[]; copies: Copy[] }>(
  item: Item,
) => ({ ...item, config: byKey(item.config), copies: byKey(item.copies) });

// The parts of a draft the API holds. The quiz's description is not read
// back by the import, and an axis holds its default language only.
const heldParts = (each: QuizDraft) => ({
  languages: each.languages,
  config: byKey(each.config),
  title: byKey(each.copies.filter(({ key }) => key === "title")),
  orientations: each.orientations.map(sorted),
  categories: each.categories.map(sorted),
  questions: each.questions.map((question) => ({
    ...sorted(question),
    answers: question.answers.map(sorted),
  })),
  axes: each.axes.map((axis) => ({
    ...sorted(axis),
    copies: byKey(
      axis.copies.filter(({ lang }) => lang === each.languages.default),
    ),
  })),
  resultModules: each.resultModules.map((module) => ({
    ...module,
    values: byKey(module.values),
  })),
});

// The scale question as an API without the editor's lists holds it: a
// stepped answer of a scale question is sent with its step's wording, so the
// editor's label is lost.
const SCALE_WORDINGS: [string, string][] = [
  ["Zdecydowanie za", "Strongly agree"],
  ["Częściowo za", "Agree"],
  ["Częściowo przeciw", "Disagree"],
  ["Zdecydowanie przeciw", "Strongly disagree"],
];

const withScaleWordings = (source: QuizDraft): QuizDraft => ({
  ...source,
  questions: source.questions.map((question, index) =>
    index === 0
      ? {
          ...question,
          answers: question.answers.map((each, position) => ({
            ...each,
            copies: copies("text", ...SCALE_WORDINGS[position]),
          })),
        }
      : question,
  ),
});

describe("toSurveyPayload()", () => {
  describe("given a quiz that uses every part the editor has", () => {
    describe("when the API has every added field", () => {
      const result = toSurveyPayload(draft, FULL);

      it("builds the payload, with nothing packed as JSON into a text", () => {
        if (!result.ok) throw new Error("refused");

        expect(hasPackedText(result.payload)).toBe(false);
      });

      it("reads back through the import as the same draft, the scale's labels and the icon included", () => {
        if (!result.ok) throw new Error("refused");

        expect(heldParts(readBack(result.payload, draft))).toEqual(
          heldParts(draft),
        );
      });

      it("keeps an axis's texts in every language", () => {
        if (!result.ok) throw new Error("refused");

        expect(
          readBack(result.payload, draft).axes[0].copies.filter(
            ({ key }) => key === "name",
          ),
        ).toEqual([
          { key: "name", lang: "pl", value: "Rynek" },
          { key: "name", lang: "en", value: "Market" },
        ]);
      });
    });

    describe("when the API has none of the added fields", () => {
      const result = toSurveyPayload(draft, BASE);

      it("packs nothing as JSON into a text, and sends every image as a plain address", () => {
        if (!result.ok) throw new Error("refused");

        expect(hasPackedText(result.payload)).toBe(false);
        expect(
          result.payload.orientations.map(({ logoUrl }) => logoUrl),
        ).toEqual([undefined, "https://cdn.example.com/idea.png", undefined]);
      });

      it("keeps every step of the scale question, with the steps' wordings", () => {
        if (!result.ok) throw new Error("refused");

        const readDraft = readBack(result.payload, draft);

        expect(
          readDraft.questions[0].answers.map(
            ({ config }) => config.find(({ key }) => key === "step")?.value,
          ),
        ).toEqual(["agree_strongly", "agree", "disagree", "disagree_strongly"]);
        expect(heldParts(readDraft).questions).toEqual(
          heldParts(withScaleWordings(draft)).questions,
        );
      });
    });

    it("keeps the draft's order and keys questions and sections by their draft ids", () => {
      const result = toSurveyPayload(draft, FULL);

      if (!result.ok) throw new Error("refused");

      const { payload } = result;

      expect(payload.questions.map(({ draftId }) => draftId)).toEqual([Q1, Q2]);
      expect(payload.sections.map(({ moduleId }) => moduleId)).toEqual([
        M1,
        M2,
      ]);
      expect(payload.sections.map(({ request }) => request.position)).toEqual([
        0, 1,
      ]);
      expect(payload.orientations.map((each) => each.id)).toEqual([O1, O2, O3]);
      expect(payload.categories.map((each) => each.id)).toEqual([C1, C2]);
      expect(payload.axes.map((each) => each.id)).toEqual([X1, X2, X3]);
    });
  });

  describe("given a quiz with exactly one category", () => {
    it("sends no category, and no question or axis names one", () => {
      const result = toSurveyPayload(
        { ...draft, categories: [draft.categories[0]] },
        FULL,
      );

      if (!result.ok) throw new Error("refused");

      expect(result.payload.categories).toEqual([]);
      expect(
        result.payload.questions.map(({ request }) => request.categoryId),
      ).toEqual([undefined, undefined]);
      expect(result.payload.axes[0]).not.toHaveProperty("categoryId");
    });
  });

  describe("given a quiz in Ukrainian", () => {
    it("sends the language under the API's code", () => {
      const result = toSurveyPayload(
        {
          ...createTestDraft(),
          languages: { default: "uk", supported: ["uk", "pl"] },
        },
        BASE,
      );

      if (!result.ok) throw new Error("refused");

      expect(result.payload.fields).toMatchObject({
        defaultLanguage: "ua",
        supportedLanguages: ["ua", "pl"],
      });
    });
  });

  describe("given a quiz with a language the API does not have", () => {
    it.each([
      ["among its languages", { default: "pl", supported: ["pl", "de"] }],
      ["as its default", { default: "de", supported: ["de", "pl"] }],
    ])("is refused when it is %s", (_, languages) => {
      expect(
        toSurveyPayload({ ...createTestDraft(), languages }, BASE),
      ).toEqual({
        ok: false,
        reason: "language",
      });
    });
  });
});
