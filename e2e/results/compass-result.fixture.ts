import {
  createResultResponse,
  RESULT_QUESTIONS,
  resultSectionsFixture,
  resultSurveyFixture,
  toQuestion,
} from "./result.fixture";

// The quiz of the result screen with a compass: its two scale axes also as
// the compass's horizontal and vertical axes, four more questions that feed
// only the compass (two for each axis, one of each pair for each pole), and a
// Nolan chart among its result sections. Two results of it: one whose
// answers all lean left and down, so the map keeps the halo, and one whose
// answers pull both ways on both axes, so the map draws its region.

const orientationId = (name: string): string => {
  const orientation = resultSurveyFixture.orientations.find(
    ({ generalName }) => generalName === name,
  );

  if (!orientation) throw new Error(`No orientation named ${name}`);

  return orientation.id;
};

export const COMPASS_RESULT_ID = "6b2e9c1a-3d4f-4a8b-9c7e-1f2a3b4c5d6e";
export const COMPASS_TITLE = "Kompas poglądów";
export const COMPASS_AXIS_NAMES = {
  horizontal: "gospodarczo",
  vertical: "światopoglądowo",
};
// What the map of the dialog says, arrow by arrow.
export const COMPASS_MAP_DESCRIPTION =
  "1. Gospodarka: wyraźnie w lewo. 2. Światopogląd: wyraźnie w dół.";

const [economyQuestion, worldviewQuestion] = RESULT_QUESTIONS;
const LEFT = orientationId("Interwencjonizm");
const RIGHT = orientationId("Wolny rynek");
const DOWN = orientationId("Progresywizm");
const UP = orientationId("Tradycjonalizm");

const COMPASS_QUESTIONS = [
  toQuestion(
    "result-q3",
    economyQuestion.categoryId,
    "Państwo powinno kontrolować ceny energii.",
    [LEFT],
    [RIGHT],
  ),
  toQuestion(
    "result-q4",
    economyQuestion.categoryId,
    "Podatki powinny być niższe, nawet kosztem usług publicznych.",
    [RIGHT],
    [LEFT],
  ),
  toQuestion(
    "result-q5",
    worldviewQuestion.categoryId,
    "Szkoła powinna uczyć o różnorodności.",
    [DOWN],
    [UP],
  ),
  toQuestion(
    "result-q6",
    worldviewQuestion.categoryId,
    "Tradycja powinna wyznaczać prawo.",
    [UP],
    [DOWN],
  ),
];

export const compassSurveyFixture = {
  ...resultSurveyFixture,
  questions: [...RESULT_QUESTIONS, ...COMPASS_QUESTIONS],
  axis: [
    ...resultSurveyFixture.axis,
    {
      id: "b1c2d3e4-0003-4f5a-9b8c-7d6e5f4a3b2c",
      name: JSON.stringify({ name: COMPASS_AXIS_NAMES.horizontal }),
      type: "compass_x_axis",
      description: "Oś gospodarcza kompasu.",
      negativeOrientations: [orientationId("Interwencjonizm")],
      positiveOrientations: [orientationId("Wolny rynek")],
    },
    {
      id: "b1c2d3e4-0004-4f5a-9b8c-7d6e5f4a3b2c",
      name: JSON.stringify({ name: COMPASS_AXIS_NAMES.vertical }),
      type: "compass_y_axis",
      description: "Oś światopoglądowa kompasu.",
      negativeOrientations: [orientationId("Progresywizm")],
      positiveOrientations: [orientationId("Tradycjonalizm")],
    },
  ],
};

// The result sections of that quiz, as the API sends them from their own
// endpoint: the fixture's, and the Nolan chart on the two compass axes.
export const compassSectionsFixture = [
  ...resultSectionsFixture,
  {
    id: "result-compass",
    type: "nolan_chart",
    position: 4,
    column: "end",
    axisIds: [
      "b1c2d3e4-0003-4f5a-9b8c-7d6e5f4a3b2c",
      "b1c2d3e4-0004-4f5a-9b8c-7d6e5f4a3b2c",
    ],
    config: [],
    copies: [
      { key: "title", value: COMPASS_TITLE },
      { key: "description", value: "Kompas dwuosiowy." },
    ],
  },
];

const toAnswers = (choices: Record<string, number>) =>
  Object.entries(choices).map(([questionId, choice]) => ({
    questionId,
    answerId: `${questionId}-a${choice}`,
  }));

// Every answer leans left and down: the economy questions towards the left
// (strongly), the worldview ones down - so every draw lands on one point and
// the map keeps its halo.
export const createCompassResultResponse = () =>
  createResultResponse(
    COMPASS_RESULT_ID,
    toAnswers({
      "result-q1": 1,
      "result-q2": 2,
      "result-q3": 1,
      "result-q4": 4,
      "result-q5": 1,
      "result-q6": 4,
    }),
  );

export const SPREAD_RESULT_ID = "9a8b7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d";

// Answers that pull both ways on both axes: the map draws the region of the
// position in place of the halo.
export const createSpreadResultResponse = () =>
  createResultResponse(
    SPREAD_RESULT_ID,
    toAnswers({
      "result-q1": 1,
      "result-q2": 2,
      "result-q3": 4,
      "result-q4": 1,
      "result-q5": 4,
      "result-q6": 1,
    }),
  );
