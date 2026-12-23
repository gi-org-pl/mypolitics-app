import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { describe, expect, it } from "vitest";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { quizBundleSchema } from "@/services/api/schemas/quizBundle";
import { TEMPORARY_RESULT_MODULE_LISTS } from "@/services/api/temporary-quiz-data";
import { TEMPORARY_API_QUIZ_OVERRIDES } from "@/services/api/temporary-quiz-data/api-quiz-overrides";
import { TEMPORARY_ORIENTATION_IMAGES } from "@/services/api/temporary-quiz-data/orientation-images";
import { TEMPORARY_PARTY_TILE_COLORS } from "@/services/api/temporary-quiz-data/party-tile-colors";
import type { OwnResultModule } from "@/types/results";
import { toQuizApiTags } from "@/utils/quiz-tags/toQuizApiTags";

import { toApiQuizBundle } from "./toApiQuizBundle";

// The generator of the bundles of the quizzes the app takes from the API: run
// with UPDATE_QUIZ_BUNDLES=true, it writes the bundle of every quiz of
// `QUIZ_PROJECT_IDS` from its export (`api-<slug>.json`, written by
// `scripts/quiz-bundles/export-api-quizzes.mjs`), the app's own list of the
// quiz and the changes given for it. Without it, it checks that every
// committed bundle is still what its sources give.
const findCatalogueEntry = (slug: string) => {
  const entry = QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug);

  if (!entry) throw new Error(`No quiz ${slug} in the catalogue`);

  return entry;
};

const isUpdate = process.env.UPDATE_QUIZ_BUNDLES === "true";
const TEMPORARY_QUIZ_DATA = "src/services/api/temporary-quiz-data";
const toExportPath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/api-${slug}.json`);
const toBundlePath = (slug: string) =>
  resolve(`${TEMPORARY_QUIZ_DATA}/quiz-bundle-${slug}.json`);

const IDS = {
  project: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
  survey: "60beb898-a4e4-4160-88c4-07a9931ab499",
  left: "cb5e42d2-f2b6-4725-9cbb-21ab7fef818c",
  right: "e1910ced-8d65-4568-8083-476cba24c52e",
  identity: "010a5a3d-0729-4315-b231-c9dd081d0d55",
  economy: "f9cc62af-260b-46f0-ac55-ad86e818b009",
  society: "9ccd7638-d271-406b-b412-42bfc2a19d5b",
  first: "30eb37ca-ba31-4fed-9b36-d9915dcb57f1",
  second: "4a1c3bef-42fc-49d2-b8c7-279a446aa9e3",
  agree: "c1646132-3eb5-49ac-8b8d-525bc9177baa",
  disagree: "a6ef4109-7141-4b0b-9924-b87a700d90b5",
  pick: "4cf08882-e9f9-4f5d-a27c-eac3f24e3a77",
  compassX: "8bd5f826-1aed-409b-8a6e-da4a76189c03",
  axis: "94e03d6a-562a-4f7f-ba67-01a1ac41effa",
  section: "e7a3dbe2-b263-444a-b686-f7c801c17879",
} as const;

const OLD_ICON =
  "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/pacyfizm.svg";
const PARTY_LOGO =
  "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/razem.png?v=2";

const toSurvey = (language: string, texts: Record<string, string>) => ({
  id: IDS.survey,
  title: texts.title,
  description: texts.description,
  createdAt: "2025-03-01T22:25:03.037Z",
  type: "OFFICIAL",
  status: "PUBLISHED",
  isPublic: true,
  logoUrl:
    "https://orlow.fra1.digitaloceanspaces.com/frontend/public/v2/mypolitics.png",
  imageUrl: null,
  averageFinishTime: 15,
  projectId: IDS.project,
  version: "mp-qt-1",
  algorithm: "default",
  orientations: [
    {
      id: IDS.left,
      description: texts.leftDescription,
      type: "IDEOLOGY",
      color: "#FFFFFF",
      logoUrl: OLD_ICON,
      avatar: null,
      surveyId: IDS.survey,
      generalName: texts.left,
      explanation: null,
      linkedOrientations: [],
    },
    {
      id: IDS.right,
      description: null,
      type: "PARTY",
      color: "#870F57",
      logoUrl: PARTY_LOGO,
      avatar: null,
      surveyId: IDS.survey,
      generalName: texts.right,
      explanation: null,
      linkedOrientations: [],
    },
    {
      id: IDS.identity,
      description: texts.leftDescription,
      type: "IDENTITY",
      color: "#FFFFFF",
      logoUrl: JSON.stringify(
        {
          m: "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/identities/a-m.png",
          f: "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/identities/a-f.png",
        },
        null,
        2,
      ),
      avatar: "1;3;1:1",
      surveyId: IDS.survey,
      generalName: JSON.stringify({ m: texts.left, f: texts.left }, null, 2),
      explanation: null,
      linkedOrientations: [IDS.left],
    },
  ],
  categories: [
    { id: IDS.society, name: texts.society, weight: 1.25 },
    { id: IDS.economy, name: texts.economy, weight: 1.25 },
  ],
  axis: [
    {
      id: IDS.compassX,
      name: "gospodarczo",
      type: "compass_x_axis",
      description: "gospodarczo",
      positiveOrientations: [IDS.right],
      negativeOrientations: [IDS.left],
      position: 1,
    },
    {
      id: IDS.axis,
      name: "Lewica-Prawica",
      type: "axis",
      description: "Lewica-Prawica",
      positiveOrientations: [IDS.right],
      negativeOrientations: [IDS.left],
      position: 0,
    },
  ],
  authors: [],
  questions: [
    {
      id: IDS.second,
      surveyId: IDS.survey,
      categoryId: IDS.economy,
      text: texts.second,
      explanation: null,
      answerType: "ONE_OF_MANY",
      status: "LIVE",
      position: 1,
      possibleAnswers: [
        {
          id: IDS.pick,
          text: texts.pick,
          weight: 4,
          questionId: IDS.second,
          orientationIds: [IDS.right],
        },
      ],
    },
    {
      id: IDS.first,
      surveyId: IDS.survey,
      categoryId: IDS.society,
      text: texts.first,
      explanation: texts.firstExplanation,
      answerType: "AGREE_OR_DISAGREE",
      status: "LIVE",
      position: 0,
      possibleAnswers: [
        {
          id: IDS.agree,
          text: texts.agree,
          weight: 2,
          questionId: IDS.first,
          orientationIds: [IDS.left],
        },
        {
          id: IDS.disagree,
          text: texts.disagree,
          weight: 2,
          questionId: IDS.first,
          orientationIds: [IDS.right],
        },
      ],
    },
  ],
  defaultLanguage: "pl",
  supportedLanguages: ["pl", "en"],
  tags: [],
  slugs: [],
  language,
});

const POLISH = {
  title: "Quiz Testowy",
  description: "Opis quizu",
  left: "Lewica",
  leftDescription: "Opis lewicy",
  right: "Prawica",
  society: "Światopogląd",
  economy: "Gospodarka",
  first: "Pierwsze pytanie",
  firstExplanation: "Wyjaśnienie",
  second: "Drugie pytanie",
  agree: "Zdecydowanie za",
  disagree: "Zdecydowanie przeciw",
  pick: "Wybór",
};

const ENGLISH = {
  ...POLISH,
  title: "Test Quiz",
  description: "",
  left: "Left",
  first: "First question",
  agree: "Strongly agree",
};

const exportFile = {
  exportedFrom: "https://api.mypolitics.pl",
  exportedOn: "2026-12-12",
  project: {
    id: IDS.project,
    name: "Projekt Testowy",
    type: "OFFICIAL",
    latestSurveyId: IDS.survey,
    createdAt: "2025-04-28T19:12:01.889Z",
    surveys: [{ id: IDS.survey, version: "mp-qt-1" }],
    defaultLanguage: "pl",
    supportedLanguages: ["pl", "en"],
  },
  surveys: { pl: toSurvey("pl", POLISH), en: toSurvey("en", ENGLISH) },
  resultSections: { pl: [], en: [] },
};

const section: OwnResultModule = {
  id: IDS.section,
  type: "nolan_chart",
  position: 0,
  axisIds: [IDS.compassX],
  orientationIds: [IDS.left],
  copies: [{ key: "description", value: { pl: "Kompas", en: "Compass" } }],
};

describe("toApiQuizBundle", () => {
  describe("given the export of a quiz of the API and its own list", () => {
    const bundle = toApiQuizBundle(exportFile, [section]);

    it("is a bundle the API takes", () => {
      expect(quizBundleSchema.safeParse(bundle).success).toBe(true);
    });

    it("names the project as the API does, in its default language", () => {
      expect(bundle.project).toEqual({
        name: { pl: "Projekt Testowy" },
        defaultLanguage: "pl",
        supportedLanguages: ["pl", "en"],
      });
    });

    it("holds each text in every language that has it", () => {
      expect(bundle.survey.title).toEqual({
        pl: "Quiz Testowy",
        en: "Test Quiz",
      });
      expect(bundle.survey.description).toEqual({ pl: "Opis quizu" });
      expect(bundle.survey.questions[0].possibleAnswers[0].text).toEqual({
        pl: "Zdecydowanie za",
        en: "Strongly agree",
      });
    });

    it("keeps the identifiers of the orientations, categories, questions and axes", () => {
      expect(bundle.survey.orientations.map(({ id }) => id)).toEqual([
        IDS.left,
        IDS.right,
        IDS.identity,
      ]);
      expect(bundle.survey.categories.map(({ id }) => id)).toEqual([
        IDS.society,
        IDS.economy,
      ]);
      expect(bundle.survey.orientations[2].linkedOrientations).toEqual([
        IDS.left,
      ]);
    });

    it("orders the questions and the axes by their place, and drops what the API gives", () => {
      expect(bundle.survey.questions.map(({ id }) => id)).toEqual([
        IDS.first,
        IDS.second,
      ]);
      expect(bundle.axes.map(({ id }) => id)).toEqual([IDS.axis, IDS.compassX]);
      expect(bundle.survey.questions[0]).not.toHaveProperty("position");
      expect(bundle.survey.questions[0].possibleAnswers[0]).not.toHaveProperty(
        "id",
      );
    });

    it("writes an old icon as the id of its icon and an image on the own host", () => {
      const [left, right, identity] = bundle.survey.orientations;

      expect(left.logoUrl).toBe("fa-hand-peace");
      expect(right.logoUrl).toBe(
        "https://files.mypolitics.pl/frontend/public/icons/v2/razem.png",
      );
      expect(JSON.parse(identity.logoUrl ?? "")).toEqual({
        m: "https://files.mypolitics.pl/frontend/public/icons/v2/identities/a-m.png",
        f: "https://files.mypolitics.pl/frontend/public/icons/v2/identities/a-f.png",
      });
      expect(bundle.survey.logoUrl).toBe(
        "https://files.mypolitics.pl/frontend/public/v2/mypolitics.png",
      );
    });

    it("describes an orientation with no description by its name, and keeps an avatar", () => {
      const [, right, identity] = bundle.survey.orientations;

      expect(right.description).toEqual(right.generalName);
      expect(identity.avatar).toBe("1;3;1:1");
      expect(right).not.toHaveProperty("avatar");
    });

    it("holds the list as result sections, each without its identifier", () => {
      expect(bundle.resultSections).toEqual([
        {
          type: "nolan_chart",
          position: 0,
          axisIds: [IDS.compassX],
          orientationIds: [IDS.left],
          copies: [
            { key: "description", value: { pl: "Kompas", en: "Compass" } },
          ],
        },
      ]);
    });
  });

  describe("given a new name for an axis", () => {
    it("writes it", () => {
      const { axes } = toApiQuizBundle(exportFile, [], {
        axisNames: { [IDS.compassX]: "Gospodarka" },
      });

      expect(axes.find(({ id }) => id === IDS.compassX)?.name).toBe(
        "Gospodarka",
      );
    });
  });

  describe("given a new name for an orientation", () => {
    it("writes it in Polish and keeps the name in the other languages", () => {
      const nameWith = (orientationNames: Record<string, string>) =>
        toApiQuizBundle(exportFile, [], {
          orientationNames,
        }).survey.orientations.find(({ id }) => id === IDS.right)?.generalName;

      expect(nameWith({ [IDS.right]: "Nowa nazwa" })).toEqual({
        ...nameWith({}),
        pl: "Nowa nazwa",
      });
    });

    it("throws for an orientation the quiz does not have", () => {
      expect(() =>
        toApiQuizBundle(exportFile, [], {
          orientationNames: { [IDS.compassX]: "Nowa nazwa" },
        }),
      ).toThrow(/to rename/);
    });
  });

  describe("given an answer whose points go to another orientation", () => {
    it("writes the new orientation in that answer, with its weight", () => {
      const { survey } = toApiQuizBundle(exportFile, [], {
        answerPoints: [
          { from: IDS.left, to: IDS.right, answerIds: [IDS.agree] },
        ],
      });

      expect(survey.questions[0].possibleAnswers[0]).toMatchObject({
        weight: 2,
        orientationIds: [IDS.right],
      });
    });

    it("throws for an orientation the quiz does not have", () => {
      expect(() =>
        toApiQuizBundle(exportFile, [], {
          answerPoints: [
            { from: IDS.left, to: IDS.section, answerIds: [IDS.agree] },
          ],
        }),
      ).toThrow();
    });
  });

  describe("given a file of the asset library for an orientation", () => {
    const tile =
      "https://assets.mypolitics.pl/assets/library/party-razem.0123abcd.webp";

    it("writes its address as the orientation's image", () => {
      const { survey } = toApiQuizBundle(exportFile, [], {}, [], {
        PARTY: { Prawica: tile },
      });

      expect(
        survey.orientations.find(({ id }) => id === IDS.right)?.logoUrl,
      ).toBe(tile);
    });

    it("throws for a name the quiz does not have", () => {
      expect(() =>
        toApiQuizBundle(exportFile, [], {}, [], { PARTY: { Lewica: tile } }),
      ).toThrow('No PARTY orientation named "Lewica"');
    });
  });

  describe("given a new name for an axis the quiz does not have", () => {
    it("throws", () => {
      expect(() =>
        toApiQuizBundle(exportFile, [], {
          axisNames: { [IDS.left]: "Gospodarka" },
        }),
      ).toThrow(/to rename/);
    });
  });

  describe("given a survey that has result sections in the API", () => {
    it("throws", () => {
      expect(() =>
        toApiQuizBundle(
          { ...exportFile, resultSections: { pl: [{ id: IDS.section }] } },
          [],
        ),
      ).toThrow(/result sections/);
    });
  });

  describe("given an export with no survey in its default language", () => {
    it("throws", () => {
      expect(() =>
        toApiQuizBundle(
          { ...exportFile, surveys: { en: exportFile.surveys.en } },
          [],
        ),
      ).toThrow(/default language/);
    });
  });

  describe("given a record with no text in any language", () => {
    it("throws", () => {
      const untitled = { ...POLISH, first: " " };

      expect(() =>
        toApiQuizBundle(
          {
            ...exportFile,
            project: { ...exportFile.project, supportedLanguages: ["pl"] },
            surveys: { pl: toSurvey("pl", untitled) },
          },
          [],
        ),
      ).toThrow(/no text/);
    });
  });

  describe("given an export that does not fit its schema", () => {
    it("throws", () => {
      expect(() =>
        toApiQuizBundle({ ...exportFile, project: {} }, []),
      ).toThrow();
    });
  });

  describe("given a list that points at a record the quiz does not have", () => {
    it("throws", () => {
      expect(() =>
        toApiQuizBundle(exportFile, [
          { ...section, axisIds: ["0b1e8a52-8f53-4f41-9d7e-5a9c2e8f0d11"] },
        ]),
      ).toThrow();
    });
  });

  describe.each(Object.keys(QUIZ_PROJECT_IDS))(
    "given the export of the quiz %s from the API",
    (slug) => {
      const bundle = toApiQuizBundle(
        JSON.parse(readFileSync(toExportPath(slug), "utf8")),
        TEMPORARY_RESULT_MODULE_LISTS[slug] ?? [],
        TEMPORARY_API_QUIZ_OVERRIDES[slug],
        toQuizApiTags(findCatalogueEntry(slug)),
        TEMPORARY_ORIENTATION_IMAGES[slug],
        TEMPORARY_PARTY_TILE_COLORS,
      );

      if (isUpdate) {
        writeFileSync(
          toBundlePath(slug),
          `${JSON.stringify(bundle, null, 2)}\n`,
          "utf8",
        );
      }

      it("is its committed bundle", () => {
        expect(JSON.parse(readFileSync(toBundlePath(slug), "utf8"))).toEqual(
          bundle,
        );
      });
    },
  );
});
