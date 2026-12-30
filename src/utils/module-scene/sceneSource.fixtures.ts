import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import type { ResultSource } from "./resultSourceContext";
import { MANY_TRAITS, SCENE_TRAITS } from "./sceneModules.fixtures";

const [car, bike, market] = SCENE_TRAITS.traits.map(({ id }) => id);

const createAnswers = (
  id: string,
  answers: [text: string, weight: number, orientationIds: string[]][],
): SurveyPossibleAnswer[] =>
  answers.map(([text, weight, orientationIds], index) => ({
    id: `${id}-a${index + 1}`,
    text,
    weight,
    orientationIds,
  }));

const createScaleQuestion = (
  id: string,
  text: string,
  forIds: string[],
  againstIds: string[] = [],
): SurveyQuestion =>
  createSurveyQuestion(id, [], {
    text,
    possibleAnswers: createAnswers(id, [
      ["Zdecydowanie za", 1, forIds],
      ["Częściowo za", 0.5, forIds],
      ["Częściowo przeciw", 0.5, againstIds],
      ["Zdecydowanie przeciw", 1, againstIds],
    ]),
  });

// The quiz and the answers behind the traits of the scenes: the bike has both
// of its questions full, the market two of three, and the car none, one of
// them skipped. The other traits of the long list hang on one question.
export const SCENE_SOURCE: ResultSource = {
  isOwn: true,
  survey: createSurvey({
    categories: [],
    orientations: MANY_TRAITS.traits,
    questions: [
      createScaleQuestion(
        "winter",
        "Rowerem jeżdżę także zimą.",
        [bike],
        [car],
      ),
      createScaleQuestion(
        "commute",
        "Kto dojeżdża do pracy rowerem, powinien dostawać za to dodatkowy dzień wolny w roku.",
        [bike],
      ),
      createScaleQuestion("market", "Warzywa kupuję na targu.", [market]),
      createScaleQuestion("district", "Każda dzielnica potrzebuje rynku.", [
        market,
      ]),
      createSurveyQuestion("friends", [], {
        text: "Gdzie najczęściej spotykasz się ze znajomymi?",
        answerType: "one-of-many",
        possibleAnswers: createAnswers("friends", [
          ["Na rynku", 1, [market]],
          ["W galerii handlowej", 1, [car]],
        ]),
      }),
      createScaleQuestion("two-cars", "Rodzina potrzebuje dwóch aut.", [car]),
      createScaleQuestion(
        "neighbours",
        "Znam swoich sąsiadów.",
        MANY_TRAITS.traits.slice(3).map(({ id }) => id),
      ),
    ],
  }),
  result: {
    scores: {
      [bike]: { points: 2, maximum: 2 },
      [market]: { points: 2.5, maximum: 3 },
      [car]: { points: 0, maximum: 3 },
    },
    answers: [
      { questionId: "winter", answerId: "winter-a1" },
      { questionId: "commute", answerId: "commute-a1" },
      { questionId: "market", answerId: "market-a1" },
      { questionId: "district", answerId: "district-a2" },
      { questionId: "friends", answerId: "friends-a1" },
      { questionId: "neighbours", answerId: "neighbours-a2" },
    ],
  },
};

export const OTHER_SOURCE: ResultSource = { ...SCENE_SOURCE, isOwn: false };

export const UNANSWERED_SOURCE: ResultSource = {
  ...OTHER_SOURCE,
  result: { ...SCENE_SOURCE.result, answers: [] },
};
