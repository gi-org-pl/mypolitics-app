import { PROJECT_ID, QUIZ_SLUG, SURVEY_ID } from "../survey/survey.fixture";

// A small identity quiz and a calculated result of it, in the shapes
// GET /v1/survey/{surveyId} and GET /v1/result/{resultId} send them.
//
// The quiz sends its own list of result modules, so the screen is composed
// from the API's list: the header over the three identities, the ideologies
// and the parties of the leader in the start column, the identity in the end
// column. It has two visible categories and two scale questions, so a taker
// can be led through it in a few steps.
//
// In the result the green progressive leads with 90 of 100, which makes its
// two parties the ones the ranking shows. In a second result it is the
// closest identity with 40 of 100 only: the list names it all the same, under
// a notice, and says that there is no closest party.

export const RESULT_ID = "3f0c2a52-6f7b-4d53-9a55-0d5f1b9f3c11";
// The result of a made-up friend who took the same quiz.
export const FRIEND_RESULT_ID = "5218cde2-beac-4234-a0a7-c72f46e979a8";
// The result of a third person of a group, who answers against the taker.
export const SECOND_FRIEND_RESULT_ID = "6b7c8d9e-0f1a-4b2c-9d4e-5f6a7b8c9d0e";
// The result of a taker whose closest identity stays below a partial match.
export const LOW_MATCH_RESULT_ID = "8d1f6c0e-2b7a-4c39-9e54-61a0c3d7f2b4";
export const LOW_MATCH_NOTICE =
  "Twoje poglądy nie są wystarczająco podobne do żadnej tożsamości (mniej niż 50% pewności).";
export const NO_PARTY_LABEL = "Brak najbliższej partii";
// An identity that answers one question of two: below the 80% a comparison
// needs to lay it over the modules.
export const PARTIAL_IDENTITY_NAME = "Liberalny demokrata";
// The identities of the quiz: what a result can be compared with.
export const IDENTITY_NAMES = [
  "Zielony postępowiec",
  "Narodowy konserwatysta",
  "Pragmatyczny centrysta",
  PARTIAL_IDENTITY_NAME,
];
export const RESULT_QUIZ_NAME = "Quiz Tożsamościowy próbny";
export const LEADER_NAME = "Zielony postępowiec";
export const PARTIES_DESCRIPTION =
  "Najpierw określamy najbliższą tożsamość, a później to, jak ta tożsamość prawdopodobnie zagłosowałaby w wyborach.";

const CATEGORY_IDS = {
  economy: "c1d2e3f4-0001-4a5b-8c6d-7e8f9a0b1c2d",
  worldview: "c1d2e3f4-0002-4a5b-8c6d-7e8f9a0b1c2d",
};

const IDS = {
  green: "a1b2c3d4-0001-4e5f-8a9b-0c1d2e3f4a5b",
  conservative: "a1b2c3d4-0002-4e5f-8a9b-0c1d2e3f4a5b",
  greens: "a1b2c3d4-0003-4e5f-8a9b-0c1d2e3f4a5b",
  newLeft: "a1b2c3d4-0004-4e5f-8a9b-0c1d2e3f4a5b",
  right: "a1b2c3d4-0005-4e5f-8a9b-0c1d2e3f4a5b",
  intervention: "a1b2c3d4-0006-4e5f-8a9b-0c1d2e3f4a5b",
  market: "a1b2c3d4-0007-4e5f-8a9b-0c1d2e3f4a5b",
  progress: "a1b2c3d4-0008-4e5f-8a9b-0c1d2e3f4a5b",
  tradition: "a1b2c3d4-0009-4e5f-8a9b-0c1d2e3f4a5b",
  centrist: "a1b2c3d4-0010-4e5f-8a9b-0c1d2e3f4a5b",
  liberal: "a1b2c3d4-0011-4e5f-8a9b-0c1d2e3f4a5b",
};

const AXIS_IDS = {
  economy: "b1c2d3e4-0001-4f5a-9b8c-7d6e5f4a3b2c",
  worldview: "b1c2d3e4-0002-4f5a-9b8c-7d6e5f4a3b2c",
};

const toOrientation = (
  id: string,
  type: "IDENTITY" | "PARTY" | "IDEOLOGY",
  generalName: string,
  color: string,
  linkedOrientations: string[] = [],
  description?: string,
) => ({
  id,
  type,
  color,
  logoUrl: null,
  surveyId: SURVEY_ID,
  generalName,
  explanation: null,
  linkedOrientations,
  ...(description === undefined ? {} : { description }),
});

// The description of an identity the result is compared with, for its card.
export const CONSERVATIVE_DESCRIPTION =
  "Naród, tradycja i silne państwo są dla niego najważniejsze.";

// The description of a pole of the economic axis, for its details.
export const INTERVENTIONISM_DESCRIPTION =
  "Państwo kieruje gospodarką, gdy rynek sobie nie radzi.";

const toPackedName = (name: string): string =>
  JSON.stringify({ name, isHidden: false });

// A scale question: the agreeing answers score the first orientations, the
// disagreeing ones the second.
export const toQuestion = (
  id: string,
  categoryId: string,
  text: string,
  agreeing: string[],
  disagreeing: string[],
) => ({
  id,
  surveyId: SURVEY_ID,
  categoryId,
  text,
  explanation: null,
  answerType: "AGREE_OR_DISAGREE",
  status: "LIVE",
  possibleAnswers: [
    { text: "Zdecydowanie za", weight: 2, orientationIds: agreeing },
    { text: "Częściowo za", weight: 1, orientationIds: agreeing },
    { text: "Częściowo przeciw", weight: 1, orientationIds: disagreeing },
    { text: "Zdecydowanie przeciw", weight: 2, orientationIds: disagreeing },
  ].map((answer, index) => ({
    ...answer,
    id: `${id}-a${index + 1}`,
    questionId: id,
  })),
});

export const RESULT_QUESTIONS = [
  toQuestion(
    "result-q1",
    CATEGORY_IDS.economy,
    "Państwo powinno inwestować w transport publiczny.",
    [IDS.green, IDS.intervention, IDS.liberal],
    [IDS.conservative, IDS.market, IDS.centrist],
  ),
  toQuestion(
    "result-q2",
    CATEGORY_IDS.worldview,
    "Związki partnerskie powinny być uznawane przez państwo.",
    [IDS.green, IDS.progress, IDS.centrist],
    [IDS.conservative, IDS.tradition],
  ),
];

export const resultSurveyFixture = {
  id: SURVEY_ID,
  projectId: PROJECT_ID,
  slugs: [QUIZ_SLUG],
  title: RESULT_QUIZ_NAME,
  description: "Quiz do testów ekranu wyników.",
  createdAt: "2025-03-01T22:25:03.037Z",
  type: "OFFICIAL",
  isPublic: true,
  averageFinishTime: 1,
  version: "e2e-results-1",
  algorithm: "default",
  authors: [],
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  orientations: [
    toOrientation(IDS.green, "IDENTITY", LEADER_NAME, "#27ae60", [
      IDS.greens,
      IDS.newLeft,
    ]),
    toOrientation(
      IDS.conservative,
      "IDENTITY",
      "Narodowy konserwatysta",
      "#2c3e50",
      [IDS.right],
      CONSERVATIVE_DESCRIPTION,
    ),
    // An identity no result of this file scores: it is in the quiz to be
    // compared with. It stands against the first question and for the second.
    toOrientation(
      IDS.centrist,
      "IDENTITY",
      "Pragmatyczny centrysta",
      "#7f8c8d",
    ),
    // An identity no result scores either, which only the first question
    // lists: it is compared question by question only.
    toOrientation(IDS.liberal, "IDENTITY", PARTIAL_IDENTITY_NAME, "#e67e22"),
    toOrientation(IDS.greens, "PARTY", "Zieloni", "#249668"),
    toOrientation(IDS.newLeft, "PARTY", "Nowa Lewica", "#a01846"),
    toOrientation(IDS.right, "PARTY", "Prawica", "#1a3a7c"),
    toOrientation(
      IDS.intervention,
      "IDEOLOGY",
      "Interwencjonizm",
      "#c0392b",
      [],
      INTERVENTIONISM_DESCRIPTION,
    ),
    toOrientation(IDS.market, "IDEOLOGY", "Wolny rynek", "#27ae60"),
    toOrientation(IDS.progress, "IDEOLOGY", "Progresywizm", "#8e44ad"),
    toOrientation(IDS.tradition, "IDEOLOGY", "Tradycjonalizm", "#16a085"),
  ],
  categories: [
    { id: CATEGORY_IDS.economy, name: toPackedName("Gospodarka"), weight: 1 },
    {
      id: CATEGORY_IDS.worldview,
      name: toPackedName("Światopogląd"),
      weight: 1,
    },
  ],
  axis: [
    {
      id: AXIS_IDS.economy,
      name: JSON.stringify({
        name: "Interwencjonizm-Wolny rynek",
        category: "Gospodarka",
        isMain: true,
      }),
      type: "axis",
      description: "Oś gospodarcza.",
      negativeOrientations: [IDS.intervention],
      positiveOrientations: [IDS.market],
    },
    {
      id: AXIS_IDS.worldview,
      name: JSON.stringify({
        name: "Progresywizm-Tradycjonalizm",
        category: "Światopogląd",
        isMain: true,
      }),
      type: "axis",
      description: "Oś światopoglądowa.",
      negativeOrientations: [IDS.progress],
      positiveOrientations: [IDS.tradition],
    },
  ],
  questions: RESULT_QUESTIONS,
};

// The result sections of that quiz, as the API sends them from their own
// endpoint: its settings and its texts, the texts in Polish.
export const resultSectionsFixture = [
  {
    id: "result-header",
    type: "header",
    position: 0,
    orientationIds: [IDS.green, IDS.conservative, IDS.centrist, IDS.liberal],
    config: [{ key: "lowMatch", value: "named" }],
    copies: [{ key: "label.lowMatch", value: LOW_MATCH_NOTICE }],
  },
  {
    id: "result-ideologies",
    type: "multi_axis",
    position: 1,
    column: "start",
    axisIds: [AXIS_IDS.economy, AXIS_IDS.worldview],
    config: [{ key: "groupBy", value: "category" }],
    copies: [{ key: "title", value: "Ideologie" }],
  },
  {
    id: "result-identity",
    type: "archetype",
    position: 2,
    column: "end",
    orientationIds: [IDS.green, IDS.conservative],
    config: [{ key: "lowMatch", value: "named" }],
    copies: [{ key: "title", value: "Tożsamość" }],
  },
  {
    id: "result-parties",
    type: "horizontal_bar",
    position: 3,
    column: "start",
    orientationIds: [IDS.greens, IDS.newLeft, IDS.right],
    config: [{ key: "selection", value: "linked_to_leader" }],
    copies: [
      { key: "title", value: "Partie" },
      { key: "description", value: PARTIES_DESCRIPTION },
      { key: "label.empty", value: NO_PARTY_LABEL },
    ],
  },
];

// A module only the result sections hold - the app keeps no list of its own
// for the quiz - with a title of its own: the identities of the quiz again,
// in the second column.
export const API_ONLY_MODULE_TITLE = "Tożsamości z API";

export const resultSectionsWithApiOnlyModuleFixture = [
  ...resultSectionsFixture,
  {
    id: "result-api-identities",
    type: "horizontal_bar",
    position: 4,
    column: "end",
    orientationIds: [IDS.green, IDS.conservative, IDS.centrist],
    axisIds: [],
    config: [],
    copies: [{ key: "title", value: API_ONLY_MODULE_TITLE }],
  },
];

const toScore = (id: string, points: number) => ({
  id,
  points,
  maxPossible: 10,
});

const TAKER_SCORES = [
  toScore(IDS.green, 9),
  toScore(IDS.conservative, 2),
  toScore(IDS.intervention, 7),
  toScore(IDS.market, 3),
  toScore(IDS.progress, 8),
  toScore(IDS.tradition, 2),
];

// The result of a taker of that quiz, once it is calculated.
export const createResultResponse = (
  resultId: string,
  answers: unknown[] = [
    { questionId: "result-q1", answerId: "result-q1-a1" },
    { questionId: "result-q2", answerId: "result-q2-a2" },
  ],
  orientations: unknown[] = TAKER_SCORES,
) => ({
  id: resultId,
  surveyId: SURVEY_ID,
  prioritizedCategories: [],
  results: {
    algorithm: "default",
    calculatedAt: "2026-10-08T10:00:00.000Z",
    orientations,
  },
  answers,
  createdAt: "2026-10-08T09:59:58.000Z",
  calculatedAt: "2026-10-08T10:00:00.000Z",
});

// The result of a taker who chose the same answers and is close to no
// identity: the green progressive is the closest, with 40 of 100.
export const createLowMatchResultResponse = () =>
  createResultResponse(LOW_MATCH_RESULT_ID, undefined, [
    toScore(IDS.green, 4),
    toScore(IDS.conservative, 2),
    toScore(IDS.intervention, 7),
    toScore(IDS.market, 3),
    toScore(IDS.progress, 8),
    toScore(IDS.tradition, 2),
  ]);

// The result of the friend: a national conservative, who chose the same
// answer of the first question as the taker and another one of the second,
// so the two agree on one question of two. Unlike the taker's, it scores the
// two parties of the taker's identity.
export const createFriendResultResponse = () =>
  createResultResponse(
    FRIEND_RESULT_ID,
    [
      { questionId: "result-q1", answerId: "result-q1-a1" },
      { questionId: "result-q2", answerId: "result-q2-a4" },
    ],
    [
      toScore(IDS.green, 4),
      toScore(IDS.conservative, 8),
      toScore(IDS.greens, 5),
      toScore(IDS.newLeft, 3),
      toScore(IDS.intervention, 6),
      toScore(IDS.market, 4),
      toScore(IDS.progress, 2),
      toScore(IDS.tradition, 8),
    ],
  );

// The result of the third person of a group: another answer than the
// taker's to both questions.
export const createSecondFriendResultResponse = () =>
  createResultResponse(SECOND_FRIEND_RESULT_ID, [
    { questionId: "result-q1", answerId: "result-q1-a4" },
    { questionId: "result-q2", answerId: "result-q2-a1" },
  ]);

// The traits of the quiz: a module whose catalogue holds an orientation the
// taker's answers earned (the interventionism, answered with the strongest
// weight) and one they did not.
export const TRAITS_MODULE_TITLE = "Cechy";

export const resultSectionsWithTraitsFixture = [
  ...resultSectionsFixture,
  {
    id: "result-traits",
    type: "traits",
    position: 4,
    column: "end",
    orientationIds: [IDS.intervention, IDS.progress],
    axisIds: [],
    config: [],
    copies: [{ key: "title", value: TRAITS_MODULE_TITLE }],
  },
];
