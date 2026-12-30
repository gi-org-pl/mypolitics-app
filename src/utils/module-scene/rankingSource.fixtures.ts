import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import type { ResultSource } from "./resultSourceContext";
import { SCENE_RANKING } from "./sceneModules.fixtures";

const [drivers, cyclists, passengers, pedestrians, tourists] =
  SCENE_RANKING.entries.map(({ orientation: { id } }) => id);

// The quiz and the answers behind the rankings of the scenes, with the very
// percents of those modules: 3 of 8 points for the drivers, 5 of 7 for the
// cyclists, 5.5 of 10.5 for the passengers, 7 of 11 for the pedestrians, and
// 2 of 9 for the tourists. The first three are counted in one category.
export const RANKING_SOURCE: ResultSource = {
  isOwn: true,
  survey: createSurvey({
    categories: [
      { id: "transport", name: "Transport", weight: 1, isHidden: false },
      { id: "greenery", name: "Zieleń", weight: 1, isHidden: false },
    ],
    orientations: SCENE_RANKING.entries.map(({ orientation }) => orientation),
    questions: [
      {
        ...createScaleQuestion(
          "school",
          "Ulica przed szkołą powinna być zamknięta dla aut.",
          { forIds: [cyclists], againstIds: [drivers], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "lanes",
          "Pas dla rowerów jest ważniejszy niż miejsca do parkowania.",
          { forIds: [cyclists], againstIds: [drivers], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "speed",
          "W centrum miasta auta powinny jeździć najwyżej 30 km na godzinę.",
          { forIds: [pedestrians], againstIds: [drivers], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "turn",
          "Na czerwonym świetle powinno być wolno skręcić w prawo.",
          { forIds: [drivers], againstIds: [pedestrians], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "racks",
          "Przed każdym sklepem powinny stać stojaki na rowery.",
          { forIds: [cyclists], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion("rain", "Rowerem jeżdżę także w deszczu.", {
          forIds: [cyclists],
          weight: 1,
        }),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "benches",
          "Na każdej ulicy powinna stać ławka.",
          { forIds: [pedestrians], weight: 2 },
        ),
        categoryId: "greenery",
      },
      {
        ...createScaleQuestion(
          "shade",
          "Nad każdym chodnikiem powinny rosnąć drzewa.",
          { forIds: [pedestrians], weight: 2 },
        ),
        categoryId: "greenery",
      },
      {
        ...createScaleQuestion(
          "squares",
          "Miasto potrzebuje więcej placów bez aut.",
          { forIds: [pedestrians], weight: 2 },
        ),
        categoryId: "greenery",
      },
      {
        ...createScaleQuestion("walks", "Na spacer chodzę codziennie.", {
          forIds: [pedestrians],
          weight: 1,
        }),
        categoryId: "greenery",
      },
      {
        ...createScaleQuestion("night", "Autobusy powinny jeździć całą noc.", {
          forIds: [passengers],
          weight: 1.5,
        }),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "local",
          "Bilet miejski powinien być najtańszy dla osób, które mieszkają w mieście.",
          { forIds: [passengers], againstIds: [tourists], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "stops",
          "Przystanki są potrzebniejsze na osiedlach niż przy zabytkach.",
          { forIds: [passengers], againstIds: [tourists], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "boat",
          "Tramwaj wodny jest potrzebniejszy niż nowa linia autobusu.",
          { forIds: [tourists], againstIds: [passengers], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "sights",
          "Autobus powinien się zatrzymywać przy każdym zabytku.",
          { forIds: [passengers, tourists], weight: 2 },
        ),
        categoryId: "transport",
      },
      {
        ...createScaleQuestion(
          "map",
          "W tramwaju powinna wisieć mapa zabytków.",
          { forIds: [passengers, tourists], weight: 1 },
        ),
        categoryId: "transport",
      },
    ],
  }),
  result: {
    scores: {
      [drivers]: { points: 3, maximum: 8 },
      [cyclists]: { points: 5, maximum: 7 },
      [passengers]: { points: 5.5, maximum: 10.5 },
      [pedestrians]: { points: 7, maximum: 11 },
      [tourists]: { points: 2, maximum: 9 },
    },
    answers: [
      { questionId: "school", answerId: "school-a1" },
      { questionId: "lanes", answerId: "lanes-a1" },
      { questionId: "speed", answerId: "speed-a3" },
      { questionId: "turn", answerId: "turn-a1" },
      { questionId: "racks", answerId: "racks-a2" },
      { questionId: "rain", answerId: "rain-a4" },
      { questionId: "benches", answerId: "benches-a1" },
      { questionId: "shade", answerId: "shade-a1" },
      { questionId: "squares", answerId: "squares-a1" },
      { questionId: "walks", answerId: "walks-a1" },
      { questionId: "night", answerId: "night-a1" },
      { questionId: "local", answerId: "local-a1" },
      { questionId: "stops", answerId: "stops-a1" },
      { questionId: "boat", answerId: "boat-a1" },
      { questionId: "sights", answerId: "sights-a4" },
      { questionId: "map", answerId: "map-a4" },
    ],
  },
};

export const OTHER_RANKING_SOURCE: ResultSource = {
  ...RANKING_SOURCE,
  isOwn: false,
};

export const UNANSWERED_RANKING_SOURCE: ResultSource = {
  ...OTHER_RANKING_SOURCE,
  result: { ...RANKING_SOURCE.result, answers: [] },
};
