import type { I18n } from "@lingui/core";

import {
  HOLIDAY_AXES,
  HOLIDAY_CHARACTERS,
  HOLIDAY_QUESTIONS,
  HOLIDAY_SCALE,
  HOLIDAY_SIDES,
} from "@/constants/how-it-works";
import { HOLIDAY_AVATARS } from "@/constants/how-it-works-avatars";
import type { HolidayQuiz } from "@/types/how-it-works";

// The example quiz in the shape of a quiz read from the API, with its texts
// in the current language. An answer counts for its side and for every
// character on that side.
export const toHolidayQuiz = (i18n: I18n): HolidayQuiz => ({
  orientations: [
    ...HOLIDAY_SIDES.map((side) => ({ ...side, type: "value" as const })),
    ...HOLIDAY_CHARACTERS.map(({ id, name, color }) => ({
      id,
      name,
      color,
      type: "character" as const,
    })),
  ].map((orientation) => ({
    ...orientation,
    name: i18n._(orientation.name),
    avatar: HOLIDAY_AVATARS[orientation.id],
  })),
  categories: HOLIDAY_AXES.map(({ id, name, weight }) => ({
    id,
    name: i18n._(name),
    weight,
    isHidden: false,
  })),
  questions: HOLIDAY_QUESTIONS.map((question) => ({
    id: question.id,
    categoryId: question.axisId,
    text: i18n._(question.text),
    answerType: "agree-or-disagree",
    possibleAnswers: HOLIDAY_SCALE.map(({ step, label, weight, side }) => ({
      id: `${question.id}-${step}`,
      text: i18n._(label),
      weight,
      step,
      orientationIds: [
        question[side],
        ...HOLIDAY_CHARACTERS.filter(({ sides }) =>
          sides.includes(question[side]),
        ).map(({ id }) => id),
      ],
    })),
  })),
});
