import type { LegacyQuizFiles } from "@/types/quiz-mock";

// A small quiz of the old site in the shapes of quiz-conversion-bot and of the
// effects read from the old GraphQL API: three ideologies, one party, one
// axis, two categories and two questions on the scale. Texts are in every
// language of the old site, with null where not written, as the bot gives
// them.

const text = (pl: string | null) => ({
  pl,
  en: null,
  fr: null,
  pt: null,
  ru: null,
  sr: null,
});

export const LEGACY_IDS = {
  survey: "606d83eb9e9c380006447f27",
  left: "606d86439e9c38000644d1c3",
  right: "606d87af9e9c380006450830",
  ecology: "606d87d99e9c380006450cb8",
  party: "606b56389e9c3800061cd6f1",
  axis: "61b3dcb6a18edb0007035a0a",
  category: "64ff8d13f229b5165031b687",
  secondCategory: "64ff8d1bf229b5165031b689",
  firstQuestion: "606d89af9e9c380006455172",
  secondQuestion: "606d89e39e9c380006455719",
};

// The same records as the mock names them (`toMockId`).
export const MOCK_IDS = {
  survey: "606d83eb-9e9c-4380-8006-447f27000000",
  project: "606d83eb-9e9c-4380-8006-447f27000001",
  left: "606d8643-9e9c-4380-8006-44d1c3000000",
  right: "606d87af-9e9c-4380-8006-450830000000",
  ecology: "606d87d9-9e9c-4380-8006-450cb8000000",
  party: "606b5638-9e9c-4380-8006-1cd6f1000000",
  axis: "61b3dcb6-a18e-4db0-8007-035a0a000000",
  category: "64ff8d13-f229-4b51-8650-31b687000000",
  secondCategory: "64ff8d1b-f229-4b51-8650-31b689000000",
  firstQuestion: "606d89af-9e9c-4380-8006-455172000000",
  secondQuestion: "606d89e3-9e9c-4380-8006-455719000000",
  // The four steps of the scale of the first question, strongly agreeing
  // first.
  firstQuestionAnswers: [
    "606d89af-9e9c-4380-8006-455172000100",
    "606d89af-9e9c-4380-8006-455172000101",
    "606d89af-9e9c-4380-8006-455172000102",
    "606d89af-9e9c-4380-8006-455172000103",
  ],
  secondQuestionAnswers: [
    "606d89e3-9e9c-4380-8006-455719000100",
    "606d89e3-9e9c-4380-8006-455719000101",
    "606d89e3-9e9c-4380-8006-455719000102",
    "606d89e3-9e9c-4380-8006-455719000103",
  ],
};

const orientation = (id: string, name: string, color: string) => ({
  id,
  description: text(`Opis: ${name}`),
  type: "IDEOLOGY",
  color,
  generalName: text(name),
  explanation: null,
  linkedOrientations: [],
  logoUrl: `https://files.mypolitics.pl/icons/${id}.png`,
  surveyId: "",
});

const question = (id: string, statement: string, categoryId: string) => ({
  id,
  surveyId: null,
  categoryId,
  text: text(statement),
  explanation: text(null),
  answerType: "FOR_AND_AGAINST",
  status: null,
  possibleAnswers: [],
});

export const legacyQuiz = {
  id: LEGACY_IDS.survey,
  title: text("Test na kraje testowe"),
  description: text("Sprawdź swoje poglądy!"),
  createdAt: "2021-04-07T10:05:31.069Z",
  hidden: false,
  logoUrl: "",
  type: "OFFICIAL",
  isPublic: true,
  imageUrl: null,
  averageFinishTime: 11,
  projectId: null,
  version: null,
  algorithm: null,
  defaultLanguage: null,
  supportedLanguages: ["POLISH"],
  orientations: [
    orientation(LEGACY_IDS.left, "Lewica", "#f44336"),
    orientation(LEGACY_IDS.right, "Prawica", "#2196f3"),
    orientation(LEGACY_IDS.ecology, "Ekologia", "#4caf50"),
  ],
  categories: [
    { id: LEGACY_IDS.category, name: text("Gospodarka"), weight: 1 },
    { id: LEGACY_IDS.secondCategory, name: text("Ekologia"), weight: 2 },
  ],
  axes: [
    {
      id: LEGACY_IDS.axis,
      name: text(null),
      type: "axis",
      description: null,
      positiveOrientations: LEGACY_IDS.left,
      negativeOrientations: LEGACY_IDS.right,
    },
  ],
  authors: [{ id: "6062f21123ca4f0006d86e44", email: null, name: null }],
  questions: [
    question(
      LEGACY_IDS.firstQuestion,
      "Podatki powinny być wyższe.",
      LEGACY_IDS.category,
    ),
    question(LEGACY_IDS.secondQuestion, "Lasy są ważniejsze od dróg.", ""),
  ],
  traits: [],
};

export const legacyEffects = {
  parties: [
    {
      id: LEGACY_IDS.party,
      name: "Partia Testowa",
      color: null,
      logoUrl: "https://files.mypolitics.pl/icons/partia.png",
    },
  ],
  questions: [
    {
      id: LEGACY_IDS.firstQuestion,
      effects: {
        type: "FOR_AND_AGAINST",
        agree: {
          ideologies: [{ id: LEGACY_IDS.left }],
          parties: [{ id: LEGACY_IDS.party }],
        },
        disagree: { ideologies: [{ id: LEGACY_IDS.right }], parties: [] },
      },
    },
    {
      id: LEGACY_IDS.secondQuestion,
      effects: {
        type: "FOR_AND_AGAINST",
        agree: { ideologies: [{ id: LEGACY_IDS.ecology }], parties: [] },
        disagree: { ideologies: [{ id: LEGACY_IDS.right }], parties: [] },
      },
    },
  ],
};

export const legacyQuizFiles: LegacyQuizFiles = {
  quiz: legacyQuiz,
  effects: legacyEffects,
};
