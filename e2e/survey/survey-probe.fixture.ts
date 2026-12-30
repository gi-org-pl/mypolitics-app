// A made-up survey of a study in the shape the API sends it: tagged, with no
// orientations and no categories, so nothing can be calculated from its
// answers. The study does not exist.

export const PROBE_ID = "7c1f0a52-3d84-4b6e-9f27-5a0e8d6b1c43";
export const PROBE_NAME = "Przykładowe badanie";
export const PROBE_TAG = "research-probe";

const SCALE = [
  { text: "Zdecydowanie tak", type: "STRONGLY_AGREE" },
  { text: "Raczej tak", type: "AGREE" },
  { text: "Raczej nie", type: "DISAGREE" },
  { text: "Zdecydowanie nie", type: "STRONGLY_DISAGREE" },
];

const toQuestion = (id: string, text: string) => ({
  id,
  surveyId: PROBE_ID,
  text,
  explanation: null,
  answerType: "AGREE_OR_DISAGREE",
  status: "LIVE",
  possibleAnswers: SCALE.map((answer, index) => ({
    ...answer,
    id: `${id}-a${index + 1}`,
    weight: 1,
    questionId: id,
    orientationIds: [] as string[],
  })),
});

export const PROBE_QUESTIONS = [
  toQuestion("p1", "Mam wpływ na to, co dzieje się w mojej okolicy."),
  toQuestion("p2", "W mojej okolicy łatwo znaleźć miejsce na spotkanie."),
  toQuestion("p3", "Chętnie pomagam ludziom, którzy mieszkają obok mnie."),
];

export const probeSurveyFixture = {
  id: PROBE_ID,
  projectId: "7c1f0a52-3d84-4b6e-9f27-5a0e8d6b1c44",
  slugs: ["przykladowe-badanie"],
  title: PROBE_NAME,
  description:
    "Sprawdzamy, jak ludzie widzą swoją okolicę i czy czują, że mają na nią wpływ.",
  createdAt: "2026-12-01T10:00:00.000Z",
  type: "OFFICIAL",
  isPublic: true,
  averageFinishTime: 1,
  version: "e2e-1",
  algorithm: "default",
  authors: [],
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  tags: [PROBE_TAG],
  orientations: [],
  categories: [],
  axis: [],
  questions: PROBE_QUESTIONS,
};
