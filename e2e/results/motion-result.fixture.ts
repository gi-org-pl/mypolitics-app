import { resultSectionsFixture, resultSurveyFixture } from "./result.fixture";

// The quiz of `result.fixture.ts` with more to unfold, for the scenarios of
// how the result modules move from one state to the next:
// - each of its two categories has a second axis, so the ideologies are two
//   groups of two axes that can be opened, and the second group travels to
//   the top of its card when it is opened;
// - a ranking of every orientation of the quiz, folded after its second
//   row, so that folding it again takes its control far up the page;
// - the parties folded after the first, at the end of the page;
// - the identity with its ranking.

// The titles of the modules the scenarios use.
export const AXES_MODULE_TITLE = "Ideologie";
export const RANKING_MODULE_TITLE = "Wszystkie orientacje";
export const IDENTITY_MODULE_TITLE = "Tożsamość";
export const PARTIES_MODULE_TITLE = "Partie";

// The names of the two groups of axes, in their order on the card.
export const GROUP_NAMES = ["Gospodarka", "Światopogląd"];

type SurveyAxis = (typeof resultSurveyFixture.axis)[number];

// A second axis of the category of `axis`, between the same poles.
const toSecondAxis = (axis: SurveyAxis, id: string, name: string) => {
  const { category } = JSON.parse(axis.name) as { category: string };

  return {
    ...axis,
    id,
    name: JSON.stringify({ name, category, isMain: false }),
  };
};

const [economyAxis, worldviewAxis] = resultSurveyFixture.axis;

export const motionSurveyFixture = {
  ...resultSurveyFixture,
  axis: [
    economyAxis,
    toSecondAxis(
      economyAxis,
      "b1c2d3e4-0003-4f5a-9b8c-7d6e5f4a3b2c",
      "Podatki",
    ),
    worldviewAxis,
    toSecondAxis(
      worldviewAxis,
      "b1c2d3e4-0004-4f5a-9b8c-7d6e5f4a3b2c",
      "Obyczaje",
    ),
  ],
};

const [header, ideologies, identity, parties] = resultSectionsFixture;

// The long ranking opens the start column, then the axes, then every party
// folded after the first, so that the start column is the longer one and
// ends the page; the identity stands alone in the end column.
export const motionSectionsFixture = [
  header,
  {
    id: "result-every-orientation",
    type: "horizontal_bar",
    position: 1,
    column: "start",
    orientationIds: motionSurveyFixture.orientations.map(({ id }) => id),
    config: [
      { key: "selection", value: "all" },
      { key: "visibleRows", value: 2 },
    ],
    copies: [{ key: "title", value: RANKING_MODULE_TITLE }],
  },
  {
    ...identity,
    position: 2,
    orientationIds: motionSurveyFixture.orientations
      .filter(({ type }) => type === "IDENTITY")
      .map(({ id }) => id),
  },
  {
    ...ideologies,
    position: 3,
    axisIds: motionSurveyFixture.axis.map(({ id }) => id),
  },
  {
    ...parties,
    position: 4,
    config: [
      { key: "selection", value: "all" },
      { key: "visibleRows", value: 1 },
    ],
  },
];
