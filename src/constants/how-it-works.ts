import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { HolidayAnswers } from "@/types/how-it-works";
import type { OrientationType } from "@/types/orientation";
import type { SurveyAnswerKind } from "@/types/survey";

// The example quiz of the page about the algorithm. It is about holidays, so
// that no answer is the right one and no party or person is in it.

export const HOW_IT_WORKS_SLUG = "how-it-works";

export const HOLIDAY_SIDES: readonly {
  id: string;
  name: MessageDescriptor;
  color: string;
  type: OrientationType;
}[] = [
  { id: "mountains", name: msg`Góry`, color: "#3F7D58", type: "place" },
  { id: "sea", name: msg`Morze`, color: "#2F7FB8", type: "place" },
  { id: "calm", name: msg`Spokój`, color: "#7A62B3", type: "value" },
  { id: "adventure", name: msg`Przygoda`, color: "#C9652B", type: "value" },
];

// Two topics, each with an axis between two sides. A topic the taker marks as
// important weighs this much more; every quiz sets the number itself.
export const HOLIDAY_AXES: readonly {
  id: string;
  name: MessageDescriptor;
  start: string;
  end: string;
  weight: number;
}[] = [
  {
    id: "place",
    name: msg`Miejsce`,
    start: "mountains",
    end: "sea",
    weight: 1.5,
  },
  {
    id: "pace",
    name: msg`Tempo`,
    start: "calm",
    end: "adventure",
    weight: 1.5,
  },
];

// Invented characters, each between two sides.
export const HOLIDAY_CHARACTERS: readonly {
  id: string;
  name: MessageDescriptor;
  color: string;
  sides: readonly [place: string, pace: string];
}[] = [
  {
    id: "climber",
    name: msg`Taterniczka`,
    color: "#B5553F",
    sides: ["mountains", "adventure"],
  },
  {
    id: "shepherd",
    name: msg`Baca`,
    color: "#5E7A3A",
    sides: ["mountains", "calm"],
  },
  {
    id: "sailor",
    name: msg`Żeglarka`,
    color: "#2B6C99",
    sides: ["sea", "adventure"],
  },
  {
    id: "sunbather",
    name: msg`Plażowicz`,
    color: "#B98512",
    sides: ["sea", "calm"],
  },
];

export const HOLIDAY_QUESTIONS: readonly {
  id: string;
  axisId: string;
  text: MessageDescriptor;
  agree: string; // the side the agreeing answers count for
  disagree: string;
}[] = [
  {
    id: "trail",
    axisId: "place",
    text: msg`Wolę szlak niż plażę.`,
    agree: "mountains",
    disagree: "sea",
  },
  {
    id: "plan",
    axisId: "pace",
    text: msg`Lubię wyjazdy bez planu.`,
    agree: "adventure",
    disagree: "calm",
  },
  {
    id: "water",
    axisId: "place",
    text: msg`Najlepiej odpoczywam nad wodą.`,
    agree: "sea",
    disagree: "mountains",
  },
  {
    id: "sleep",
    axisId: "pace",
    text: msg`W wakacje trzeba się wyspać.`,
    agree: "calm",
    disagree: "adventure",
  },
  {
    id: "summit",
    axisId: "place",
    text: msg`Najlepszy widok jest ze szczytu.`,
    agree: "mountains",
    disagree: "sea",
  },
];

// The answers of the scale with the weights scale questions have in the
// quizzes of myPolitics.
export const HOLIDAY_SCALE: readonly {
  step: SurveyAnswerKind;
  label: MessageDescriptor;
  weight: number;
  side: "agree" | "disagree";
}[] = [
  {
    step: "strongly-agree",
    label: msg`Zdecydowanie za`,
    weight: 2,
    side: "agree",
  },
  { step: "agree", label: msg`Częściowo za`, weight: 1, side: "agree" },
  {
    step: "disagree",
    label: msg`Częściowo przeciw`,
    weight: 1,
    side: "disagree",
  },
  {
    step: "strongly-disagree",
    label: msg`Zdecydowanie przeciw`,
    weight: 2,
    side: "disagree",
  },
];

// The answers the pictures are drawn from until the reader gives their own.
export const EXAMPLE_HOLIDAY_ANSWERS: HolidayAnswers = {
  trail: "strongly-agree",
  plan: "strongly-agree",
  water: "strongly-disagree",
  sleep: "agree",
  summit: "disagree",
};

// The answer the picture of the weights gives to a question of each topic.
export const WEIGHT_EXAMPLE_STEP: SurveyAnswerKind = "strongly-agree";

// How long a scene that plays by itself shows its first picture.
export const FIRST_PICTURE_MS = 1400;
