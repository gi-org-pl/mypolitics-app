import { createScaleQuestion } from "@/utils/vitest/survey/createScaleQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import type { ResultSource } from "./resultSourceContext";
import { SCENE_ARCHETYPE } from "./sceneModules.fixtures";

const [driver, gardener, regular] = SCENE_ARCHETYPE.entries.map(
  ({ orientation: { id } }) => id,
);

// The quiz and the answers behind the archetype of the scenes, with the very
// percents of that module: 4 of 13 points for the driver, 6.5 of 9.5 for the
// gardener, and 7 of 13 for the regular of the market.
export const ARCHETYPE_SOURCE: ResultSource = {
  isOwn: true,
  survey: createSurvey({
    categories: [],
    orientations: SCENE_ARCHETYPE.entries.map(({ orientation }) => orientation),
    questions: [
      createScaleQuestion(
        "trees",
        "Drzewo jest ważniejsze niż miejsce do parkowania.",
        { forIds: [gardener], againstIds: [driver], weight: 2 },
      ),
      createScaleQuestion(
        "lawn",
        "Trawnik przed blokiem powinien zamienić się w łąkę.",
        { forIds: [gardener], againstIds: [driver], weight: 2 },
      ),
      createScaleQuestion("garage", "Nowy blok może się obyć bez garażu.", {
        forIds: [gardener],
        againstIds: [driver],
        weight: 2,
      }),
      createScaleQuestion("balcony", "Na balkonie hoduję zioła.", {
        forIds: [gardener],
        weight: 1.5,
      }),
      createScaleQuestion("road", "Obwodnica jest ważniejsza niż nowy park.", {
        forIds: [driver],
        againstIds: [gardener],
        weight: 2,
      }),
      createScaleQuestion(
        "drive",
        "Na zakupy wygodniej pojechać autem niż pójść pieszo.",
        { forIds: [driver], againstIds: [regular], weight: 2 },
      ),
      createScaleQuestion("stall", "Przy targu powinien być duży parking.", {
        forIds: [driver, regular],
        weight: 2,
      }),
      createScaleQuestion(
        "sunday",
        "W niedzielę rano jeżdżę autem na targ staroci.",
        { forIds: [driver, regular], weight: 1 },
      ),
      createScaleQuestion("season", "Truskawki kupuję tylko w sezonie.", {
        forIds: [regular],
        weight: 2,
      }),
      createScaleQuestion(
        "names",
        "Znam po imieniu kogoś, kto sprzedaje na targu.",
        { forIds: [regular], weight: 2 },
      ),
      createScaleQuestion("rent", "Miasto powinno obniżyć opłaty za stoiska.", {
        forIds: [regular],
        weight: 2,
      }),
      createScaleQuestion(
        "evening",
        "Targ powinien być czynny także wieczorem.",
        { forIds: [regular], weight: 2 },
      ),
    ],
  }),
  result: {
    scores: {
      [driver]: { points: 4, maximum: 13 },
      [gardener]: { points: 6.5, maximum: 9.5 },
      [regular]: { points: 7, maximum: 13 },
    },
    answers: [
      { questionId: "trees", answerId: "trees-a1" },
      { questionId: "lawn", answerId: "lawn-a1" },
      { questionId: "garage", answerId: "garage-a2" },
      { questionId: "balcony", answerId: "balcony-a1" },
      { questionId: "road", answerId: "road-a1" },
      { questionId: "drive", answerId: "drive-a1" },
      { questionId: "stall", answerId: "stall-a4" },
      { questionId: "sunday", answerId: "sunday-a4" },
      { questionId: "season", answerId: "season-a1" },
      { questionId: "names", answerId: "names-a1" },
      { questionId: "rent", answerId: "rent-a1" },
      { questionId: "evening", answerId: "evening-a2" },
    ],
  },
};

export const OTHER_ARCHETYPE_SOURCE: ResultSource = {
  ...ARCHETYPE_SOURCE,
  isOwn: false,
};

export const UNANSWERED_ARCHETYPE_SOURCE: ResultSource = {
  ...OTHER_ARCHETYPE_SOURCE,
  result: { ...ARCHETYPE_SOURCE.result, answers: [] },
};
