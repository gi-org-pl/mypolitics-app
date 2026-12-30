import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import type { SurveyQuestion } from "@/types/survey";
import { toNolanContributions } from "@/utils/compass/contributions/toNolanContributions";
import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import type { ResultSource } from "./resultSourceContext";
import { SCENE_COMPASS } from "./sceneModules.fixtures";

const { horizontal, vertical } = SCENE_COMPASS;
const onFoot = horizontal.start.orientation.id;
const byCar = horizontal.end.orientation.id;
const low = vertical.start.orientation.id;
const high = vertical.end.orientation.id;

const inCategory = (
  categoryId: string,
  questions: SurveyQuestion[],
): SurveyQuestion[] =>
  questions.map((question) => ({ ...question, categoryId }));

const survey = createSurvey({
  orientations: [horizontal, vertical].flatMap(({ start, end }) => [
    start.orientation,
    end.orientation,
  ]),
  axes: [
    {
      id: horizontal.id,
      name: horizontal.name,
      type: "compass_x_axis",
      negativeOrientationIds: [onFoot],
      positiveOrientationIds: [byCar],
      isMain: true,
    },
    {
      id: vertical.id,
      name: vertical.name,
      type: "compass_y_axis",
      negativeOrientationIds: [low],
      positiveOrientationIds: [high],
      isMain: true,
    },
  ],
  categories: [
    { id: "transport", name: "Transport", weight: 1, isHidden: false },
    { id: "buildings", name: "Zabudowa", weight: 1, isHidden: false },
    { id: "districts", name: "Dzielnice", weight: 1, isHidden: false },
    { id: "monuments", name: "Zabytki", weight: 1, isHidden: false },
  ],
  questions: [
    ...inCategory("transport", [
      createScaleQuestion(
        "streets",
        "Więcej ulic powinno być tylko pieszych.",
        {
          forIds: [onFoot],
          againstIds: [byCar],
          weight: 2,
        },
      ),
      createScaleQuestion(
        "parking",
        "Nowe osiedle powinno mieć miejsce postojowe dla każdego mieszkania.",
        { forIds: [byCar], againstIds: [onFoot], weight: 2 },
      ),
      createScaleQuestion("bus", "Autobus powinien jechać przed autami.", {
        forIds: [onFoot],
        againstIds: [byCar],
        weight: 2,
      }),
      createScaleQuestion(
        "road",
        "Przez centrum powinna biec szersza droga, nawet kosztem chodników i drzew.",
        { forIds: [byCar], againstIds: [onFoot], weight: 2 },
      ),
      createScaleQuestion("school", "Pod szkołami nie powinno być aut.", {
        forIds: [onFoot],
        againstIds: [byCar],
        weight: 2,
      }),
    ]),
    ...inCategory("buildings", [
      createScaleQuestion("towers", "Przy metrze powinny stać wieżowce.", {
        forIds: [high],
        againstIds: [low],
        weight: 2,
      }),
      createScaleQuestion(
        "height",
        "Nowy blok nie powinien być wyższy od domów obok.",
        { forIds: [low], againstIds: [high], weight: 2 },
      ),
      createScaleQuestion(
        "growth",
        "Miasto powinno rosnąć w górę, nie wszerz.",
        {
          forIds: [high],
          againstIds: [low],
          weight: 2,
        },
      ),
    ]),
    ...inCategory("districts", [
      createScaleQuestion(
        "market",
        "Każda dzielnica powinna mieć swój rynek.",
        {
          forIds: [onFoot, low],
          againstIds: [byCar, high],
          weight: 2,
        },
      ),
    ]),
    ...inCategory("monuments", [
      createScaleQuestion("tenement", "Kamienice trzeba remontować.", {
        forIds: [low],
        againstIds: [high],
      }),
      createScaleQuestion("skyline", "Wieżowiec może stać obok zamku.", {
        forIds: [high],
        againstIds: [low],
      }),
    ]),
  ],
});

// The quiz and the answers behind the compass of the scenes: the transport
// takes the point left, the buildings up, the districts left and back down,
// and the two answers about the monuments even out. One question of the
// transport is skipped.
export const COMPASS_SOURCE: ResultSource = {
  isOwn: true,
  survey,
  result: {
    scores: {
      [onFoot]: { points: 7, maximum: 12 },
      [byCar]: { points: 1, maximum: 12 },
      [low]: { points: 2.5, maximum: 10 },
      [high]: { points: 5.5, maximum: 10 },
    },
    answers: [
      { questionId: "streets", answerId: "streets-a1" },
      { questionId: "parking", answerId: "parking-a4" },
      { questionId: "bus", answerId: "bus-a2" },
      { questionId: "road", answerId: "road-a2" },
      { questionId: "towers", answerId: "towers-a1" },
      { questionId: "height", answerId: "height-a3" },
      { questionId: "growth", answerId: "growth-a1" },
      { questionId: "market", answerId: "market-a1" },
      { questionId: "tenement", answerId: "tenement-a2" },
      { questionId: "skyline", answerId: "skyline-a2" },
    ],
  },
};

export const OTHER_COMPASS_SOURCE: ResultSource = {
  ...COMPASS_SOURCE,
  isOwn: false,
};

export const UNANSWERED_COMPASS_SOURCE: ResultSource = {
  ...OTHER_COMPASS_SOURCE,
  result: { ...COMPASS_SOURCE.result, answers: [] },
};

// The compass of that result, with the way the answers built its place.
export const SOURCE_COMPASS: ResolvedModuleOf<"nolan_chart"> = {
  ...SCENE_COMPASS,
  horizontal: {
    ...horizontal,
    start: { ...horizontal.start, value: (7 / 12) * 100 },
    end: { ...horizontal.end, value: (1 / 12) * 100 },
  },
  vertical: {
    ...vertical,
    start: { ...vertical.start, value: 25 },
    end: { ...vertical.end, value: 55 },
  },
  contributions: toNolanContributions(
    survey,
    COMPASS_SOURCE.result.answers,
    [],
  ),
};
