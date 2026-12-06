import {
  createResultResponse,
  resultSectionsFixture,
  resultSurveyFixture,
} from "./result.fixture";

// The quiz of the result screen with a compass: its two scale axes also as
// the compass's horizontal and vertical axes, and a Nolan chart among its
// result sections. The taker of `createResultResponse` agrees strongly with the
// economy question (left) and partly with the worldview one (down), so each
// of the two categories moves the position once.

const orientationId = (name: string): string => {
  const orientation = resultSurveyFixture.orientations.find(
    ({ generalName }) => generalName === name,
  );

  if (!orientation) throw new Error(`No orientation named ${name}`);

  return orientation.id;
};

export const COMPASS_RESULT_ID = "6b2e9c1a-3d4f-4a8b-9c7e-1f2a3b4c5d6e";
export const COMPASS_AXIS_NAMES = {
  horizontal: "gospodarczo",
  vertical: "światopoglądowo",
};
// What the zoomed map of the dialog says, arrow by arrow.
export const COMPASS_MAP_DESCRIPTION =
  "1. Gospodarka: wyraźnie w lewo. 2. Światopogląd: wyraźnie w dół.";

export const compassSurveyFixture = {
  ...resultSurveyFixture,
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
    copies: [{ key: "description", value: "Kompas dwuosiowy." }],
  },
];

export const createCompassResultResponse = () =>
  createResultResponse(COMPASS_RESULT_ID);
