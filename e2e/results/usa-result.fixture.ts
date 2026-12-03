import { USA_SURVEY_ID } from "../../src/constants/result-modules.fixtures";

const CATEGORY_IDS = {
  economy: "a0b1c2d3-0001-4e5f-8a9b-0c1d2e3f4a5b",
  society: "a0b1c2d3-0002-4e5f-8a9b-0c1d2e3f4a5b",
  environment: "a0b1c2d3-0003-4e5f-8a9b-0c1d2e3f4a5b",
};

const ORIENTATION_IDS = {
  laissezFaire: "604d5e9c4cb55b0006902d03",
  interventionism: "604d5eb84cb55b0006902d6b",
  progressivism: "604d5f1a4cb55b000690304f",
  traditionalism: "604d5f2c4cb55b00069030ea",
  ecology: "604d5fad4cb55b00069033cc",
  industrialism: "604d5fc24cb55b0006903504",
  dsa: "604d64e04cb55b00069056dc",
  libertarianParty: "604d65004cb55b0006905822",
  greenNewDeal: "604d65584cb55b0006905b5a",
};

const AXIS_IDS = {
  economy: "6127da62dbf2490006703603",
  society: "6127da62dbf2490006703604",
  environment: "6127da62dbf2490006703605",
};

const toOrientation = (
  id: string,
  generalName: string,
  type: "IDEOLOGY" | "PARTY",
  color: string,
) => ({
  id,
  type,
  color,
  logoUrl: null,
  surveyId: USA_SURVEY_ID,
  generalName,
  explanation: null,
  linkedOrientations: [],
});

const toPackedName = (name: string) =>
  JSON.stringify({ name, isHidden: false });

const toQuestion = (
  id: string,
  categoryId: string,
  text: string,
  supportingOrientations: string[],
  opposingOrientations: string[],
) => ({
  id,
  surveyId: USA_SURVEY_ID,
  categoryId,
  text,
  explanation: null,
  answerType: "AGREE_OR_DISAGREE",
  status: "LIVE",
  possibleAnswers: [
    {
      text: "Zdecydowanie za",
      weight: 2,
      orientationIds: supportingOrientations,
    },
    {
      text: "Częściowo za",
      weight: 1,
      orientationIds: supportingOrientations,
    },
    {
      text: "Częściowo przeciw",
      weight: 1,
      orientationIds: opposingOrientations,
    },
    {
      text: "Zdecydowanie przeciw",
      weight: 2,
      orientationIds: opposingOrientations,
    },
  ].map((answer, index) => ({
    ...answer,
    id: `${id}-a${index + 1}`,
    questionId: id,
  })),
});

const toAxis = (
  id: string,
  name: string,
  category: string,
  negativeOrientation: string,
  positiveOrientation: string,
) => ({
  id,
  name: JSON.stringify({ name, category, isMain: true }),
  type: "axis",
  description: null,
  negativeOrientations: [negativeOrientation],
  positiveOrientations: [positiveOrientation],
});

export const USA_RESULT_QUESTIONS = [
  toQuestion(
    "usa-result-q1",
    CATEGORY_IDS.economy,
    "Rząd powinien ograniczać ingerencję w gospodarkę.",
    [ORIENTATION_IDS.laissezFaire],
    [ORIENTATION_IDS.interventionism],
  ),
  toQuestion(
    "usa-result-q2",
    CATEGORY_IDS.society,
    "Prawo powinno nadążać za zmianami społecznymi.",
    [ORIENTATION_IDS.progressivism],
    [ORIENTATION_IDS.traditionalism],
  ),
];

export const usaResultSurveyFixture = {
  id: USA_SURVEY_ID,
  title: "Quiz polityczny USA — lokalny mock",
  description: "Lokalny quiz demonstracyjny do sprawdzania układu wyników.",
  createdAt: "2025-03-01T22:25:03.037Z",
  type: "OFFICIAL",
  isPublic: true,
  averageFinishTime: 1,
  version: "e2e-usa-results-1",
  algorithm: "default",
  authors: [],
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  orientations: [
    toOrientation(
      ORIENTATION_IDS.laissezFaire,
      "Leseferyzm",
      "IDEOLOGY",
      "#249668",
    ),
    toOrientation(
      ORIENTATION_IDS.interventionism,
      "Interwencjonizm",
      "IDEOLOGY",
      "#c0392b",
    ),
    toOrientation(
      ORIENTATION_IDS.progressivism,
      "Progresywizm",
      "IDEOLOGY",
      "#8e44ad",
    ),
    toOrientation(
      ORIENTATION_IDS.traditionalism,
      "Tradycjonalizm",
      "IDEOLOGY",
      "#16a085",
    ),
    toOrientation(ORIENTATION_IDS.ecology, "Ekologia", "IDEOLOGY", "#2ecc71"),
    toOrientation(
      ORIENTATION_IDS.industrialism,
      "Industrializm",
      "IDEOLOGY",
      "#7f8c8d",
    ),
    toOrientation(
      ORIENTATION_IDS.dsa,
      "Democratic Socialists of America",
      "PARTY",
      "#a01846",
    ),
    toOrientation(
      ORIENTATION_IDS.libertarianParty,
      "Libertarian Party",
      "PARTY",
      "#1a3a7c",
    ),
    toOrientation(
      ORIENTATION_IDS.greenNewDeal,
      "Green New Deal",
      "PARTY",
      "#27ae60",
    ),
  ],
  categories: [
    { id: CATEGORY_IDS.economy, name: toPackedName("Gospodarka"), weight: 1 },
    {
      id: CATEGORY_IDS.society,
      name: toPackedName("Społeczeństwo"),
      weight: 1,
    },
    {
      id: CATEGORY_IDS.environment,
      name: toPackedName("Środowisko"),
      weight: 1,
    },
  ],
  axis: [
    toAxis(
      AXIS_IDS.economy,
      "Leseferyzm-Interwencjonizm",
      "Gospodarka",
      ORIENTATION_IDS.laissezFaire,
      ORIENTATION_IDS.interventionism,
    ),
    toAxis(
      AXIS_IDS.society,
      "Progresywizm-Tradycjonalizm",
      "Społeczeństwo",
      ORIENTATION_IDS.progressivism,
      ORIENTATION_IDS.traditionalism,
    ),
    toAxis(
      AXIS_IDS.environment,
      "Ekologia-Industrializm",
      "Środowisko",
      ORIENTATION_IDS.ecology,
      ORIENTATION_IDS.industrialism,
    ),
  ],
  questions: USA_RESULT_QUESTIONS,
  resultModules: [],
};

export const createUsaResultResponse = (
  resultId: string,
  answers: unknown[],
) => ({
  id: resultId,
  surveyId: USA_SURVEY_ID,
  prioritizedCategories: [],
  results: {
    algorithm: "default",
    calculatedAt: "2026-12-03T09:00:00.000Z",
    orientations: [
      { id: ORIENTATION_IDS.laissezFaire, points: 9, maxPossible: 10 },
      { id: ORIENTATION_IDS.interventionism, points: 3, maxPossible: 10 },
      { id: ORIENTATION_IDS.progressivism, points: 8, maxPossible: 10 },
      { id: ORIENTATION_IDS.traditionalism, points: 2, maxPossible: 10 },
      { id: ORIENTATION_IDS.ecology, points: 7, maxPossible: 10 },
      { id: ORIENTATION_IDS.industrialism, points: 4, maxPossible: 10 },
      { id: ORIENTATION_IDS.dsa, points: 6, maxPossible: 10 },
      { id: ORIENTATION_IDS.libertarianParty, points: 5, maxPossible: 10 },
      { id: ORIENTATION_IDS.greenNewDeal, points: 5, maxPossible: 10 },
    ],
  },
  answers,
  createdAt: "2026-12-03T08:59:58.000Z",
  calculatedAt: "2026-12-03T09:00:00.000Z",
});
