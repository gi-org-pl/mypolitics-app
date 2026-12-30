import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import type { ResultSource } from "./resultSourceContext";
import { SCENE_AXIS, SCENE_SINGLE_AXIS } from "./sceneModules.fixtures";

const { start, end } = SCENE_AXIS.axis;
const against = start.orientation.id;
const inFavour = end.orientation.id;
const green = SCENE_SINGLE_AXIS.entry.orientation.id;

// The quiz and the answers behind the two-sided and the single axis of the
// scenes, with the very percents of those modules: 3 of 8 points for one
// side, 9 of 13 for the other, and 4 of 9 for the single one. One question
// about the sides gave nothing, and the last one about the green is skipped.
export const AXIS_SOURCE: ResultSource = {
  isOwn: true,
  survey: createSurvey({
    categories: [],
    orientations: [
      start.orientation,
      end.orientation,
      SCENE_SINGLE_AXIS.entry.orientation,
    ],
    questions: [
      createScaleQuestion("currency", "Polska powinna zachować złotego.", {
        forIds: [against],
        againstIds: [inFavour],
        weight: 2,
      }),
      createScaleQuestion(
        "matters",
        "Unia zajmuje się sprawami, które każdy kraj powinien rozstrzygać samodzielnie, w swoim parlamencie.",
        { forIds: [against], againstIds: [inFavour], weight: 2 },
      ),
      createScaleQuestion("army", "Unii nie jest potrzebna wspólna armia.", {
        forIds: [against],
        againstIds: [inFavour],
        weight: 2,
      }),
      createScaleQuestion(
        "flag",
        "Flaga Unii nie powinna wisieć na urzędach.",
        { forIds: [against], weight: 2 },
      ),
      createScaleQuestion(
        "foreign",
        "Kraje Unii powinny prowadzić wspólną politykę zagraniczną.",
        { forIds: [inFavour], weight: 2 },
      ),
      createScaleQuestion(
        "lists",
        "W wyborach do Parlamentu Europejskiego powinny startować listy wspólne dla całej Unii.",
        { forIds: [inFavour], weight: 2 },
      ),
      createScaleQuestion("tax", "Unia powinna mieć własne podatki.", {
        forIds: [inFavour],
        weight: 2,
      }),
      createScaleQuestion(
        "studies",
        "Semestr za granicą powinien być częścią studiów.",
        { forIds: [inFavour], weight: 1 },
      ),
      createScaleQuestion("park", "W każdej dzielnicy powinien być park.", {
        forIds: [green],
        weight: 2,
      }),
      createScaleQuestion(
        "roofs",
        "Na dachach bloków powinny rosnąć rośliny.",
        {
          forIds: [green],
          weight: 2,
        },
      ),
      createScaleQuestion("lawns", "Miasto powinno rzadziej kosić trawniki.", {
        forIds: [green],
        weight: 2,
      }),
      createScaleQuestion(
        "squares",
        "Parkingi w centrum trzeba zamienić na skwery.",
        { forIds: [green], weight: 2 },
      ),
      createScaleQuestion("allotment", "Lubię pracę w ogrodzie.", {
        forIds: [green],
        weight: 1,
      }),
    ],
  }),
  result: {
    scores: {
      [against]: { points: 3, maximum: 8 },
      [inFavour]: { points: 9, maximum: 13 },
      [green]: { points: 4, maximum: 9 },
    },
    answers: [
      { questionId: "currency", answerId: "currency-a1" },
      { questionId: "matters", answerId: "matters-a2" },
      { questionId: "army", answerId: "army-a4" },
      { questionId: "flag", answerId: "flag-a4" },
      { questionId: "foreign", answerId: "foreign-a1" },
      { questionId: "lists", answerId: "lists-a1" },
      { questionId: "tax", answerId: "tax-a1" },
      { questionId: "studies", answerId: "studies-a1" },
      { questionId: "park", answerId: "park-a1" },
      { questionId: "roofs", answerId: "roofs-a2" },
      { questionId: "lawns", answerId: "lawns-a2" },
      { questionId: "squares", answerId: "squares-a4" },
    ],
  },
};

export const OTHER_AXIS_SOURCE: ResultSource = { ...AXIS_SOURCE, isOwn: false };

export const UNANSWERED_AXIS_SOURCE: ResultSource = {
  ...OTHER_AXIS_SOURCE,
  result: { ...AXIS_SOURCE.result, answers: [] },
};
