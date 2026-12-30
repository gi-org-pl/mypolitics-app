import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { PoleSide } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getSideAnswers } from "./answers/getSideAnswers";
import type { ResultSource } from "./resultSourceContext";
import {
  SCENE_MANY_AXES,
  SCENE_MULTI_AXIS,
  SCENE_ONE_GROUP,
} from "./sceneModules.fixtures";

interface Statement {
  text: string;
  side: PoleSide; // the one that agreeing gives points to
  isOneSided?: boolean; // disagreeing gives nothing to the other. Default false
  answer: 1 | 2 | 3 | 4; // the place on the scale, from the firmest yes
}

const STATEMENTS: Record<string, Statement[]> = {
  transport: [
    {
      text: "Buspas jest ważniejszy niż drugi pas dla aut.",
      side: "start",
      answer: 4,
    },
    {
      text: "Wjazd autem do centrum powinien być płatny.",
      side: "start",
      answer: 3,
    },
    {
      text: "Miasto potrzebuje obwodnicy bardziej niż nowej linii tramwajowej.",
      side: "end",
      answer: 1,
    },
    {
      text: "Autobusy nocne powinny jeździć co pół godziny.",
      side: "start",
      isOneSided: true,
      answer: 1,
    },
    {
      text: "Pod każdym blokiem powinno być miejsce dla auta.",
      side: "end",
      isOneSided: true,
      answer: 4,
    },
  ],
  cycling: [
    {
      text: "Droga rowerowa może zająć pas ruchu.",
      side: "start",
      answer: 1,
    },
    {
      text: "Korki znikną, gdy ulice będą szersze.",
      side: "end",
      answer: 3,
    },
  ],
  fares: [
    {
      text: "Komunikacja miejska powinna być bezpłatna.",
      side: "start",
      answer: 4,
    },
    {
      text: "Bilet powinien pokrywać koszt przejazdu.",
      side: "end",
      answer: 2,
    },
  ],
  greenery: [
    {
      text: "Parkingi w centrum trzeba zamienić na skwery.",
      side: "start",
      answer: 1,
    },
    {
      text: "Drzewo jest ważniejsze niż miejsce postojowe.",
      side: "start",
      answer: 2,
    },
    {
      text: "Miasto powinno budować parkingi wielopoziomowe.",
      side: "end",
      isOneSided: true,
      answer: 2,
    },
  ],
  river: [
    {
      text: "Brzeg rzeki powinien zostać dziki.",
      side: "start",
      answer: 2,
    },
    {
      text: "Nad rzeką powinny stać kawiarnie.",
      side: "end",
      answer: 2,
    },
  ],
  buildings: [
    {
      text: "Stare domy trzeba odnawiać, a nie burzyć.",
      side: "start",
      answer: 1,
    },
    {
      text: "Wysokie budynki dodają miastu uroku.",
      side: "end",
      answer: 2,
    },
  ],
  housing: [
    {
      text: "Miasto powinno samo budować mieszkania na wynajem.",
      side: "start",
      answer: 1,
    },
    {
      text: "Każdy powinien dążyć do własnego mieszkania.",
      side: "end",
      answer: 4,
    },
  ],
  culture: [
    {
      text: "Lepszy festyn na każdym osiedlu niż jeden wielki koncert.",
      side: "start",
      answer: 3,
    },
  ],
};

const ANSWERED = Object.entries(STATEMENTS).flatMap(([axisId, statements]) =>
  statements.map((statement, place) => ({
    ...statement,
    id: `${axisId}-${place + 1}`,
    axisId,
  })),
);

const AXES = SCENE_MANY_AXES.groups.flatMap(({ axes }) => axes);

// The quiz and the answers behind the axes of the scenes, every axis with
// questions of its own.
export const MULTI_AXIS_SOURCE: ResultSource = {
  isOwn: true,
  survey: createSurvey({
    categories: [],
    orientations: AXES.flatMap(({ start, end }) => [
      start.orientation,
      end.orientation,
    ]),
    axes: AXES.map(({ id, start, end }) => ({
      id,
      type: "axis",
      negativeOrientationIds: [start.orientation.id],
      positiveOrientationIds: [end.orientation.id],
      isMain: false,
    })),
    questions: AXES.flatMap(({ id: axisId, start, end }) =>
      ANSWERED.filter((statement) => statement.axisId === axisId).map(
        ({ id, text, side, isOneSided }) => {
          const agreed = side === "start" ? start : end;
          const other = side === "start" ? end : start;

          return createScaleQuestion(id, text, {
            forIds: [agreed.orientation.id],
            againstIds: isOneSided ? [] : [other.orientation.id],
            weight: 2,
          });
        },
      ),
    ),
  }),
  result: {
    scores: {},
    answers: ANSWERED.map(({ id, answer }) => ({
      questionId: id,
      answerId: `${id}-a${answer}`,
    })),
  },
};

export const OTHER_MULTI_AXIS_SOURCE: ResultSource = {
  ...MULTI_AXIS_SOURCE,
  isOwn: false,
};

export const UNANSWERED_MULTI_AXIS_SOURCE: ResultSource = {
  ...MULTI_AXIS_SOURCE,
  result: { ...MULTI_AXIS_SOURCE.result, answers: [] },
};

const toPercent = (axis: ResolvedAxis, side: PoleSide): number => {
  const answers = getSideAnswers(MULTI_AXIS_SOURCE, axis, side);
  const add = (key: "points" | "maximum") =>
    answers.reduce((sum, answer) => sum + answer[key], 0);

  return (add("points") / add("maximum")) * 100;
};

// The axes of a module with the percents those answers make.
const withPercents = (
  module: ResolvedModuleOf<"multi_axis">,
): ResolvedModuleOf<"multi_axis"> => ({
  ...module,
  groups: module.groups.map((group) => ({
    ...group,
    axes: group.axes.map((axis) => ({
      ...axis,
      start: { ...axis.start, value: toPercent(axis, "start") },
      end: { ...axis.end, value: toPercent(axis, "end") },
    })),
  })),
});

export const SOURCE_MULTI_AXIS = withPercents(SCENE_MULTI_AXIS);
export const SOURCE_ONE_GROUP = withPercents(SCENE_ONE_GROUP);
export const SOURCE_MANY_AXES = withPercents(SCENE_MANY_AXES);
