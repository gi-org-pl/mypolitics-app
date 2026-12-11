import { msg } from "@lingui/core/macro";

import type { EduSurveyWay } from "./EduSurveyParticipation.types";

// The two ways into the survey, from its methodology: the full quiz about
// democracy, or a short add-on at the end of any other quiz.
export const EDU_SURVEY_WAYS: EduSurveyWay[] = [
  {
    id: "full",
    title: msg`Pełny quiz o demokracji`,
    text: msg`Ok. 30 pytań i wynik, który pokazuje Twoje postawy obywatelskie.`,
  },
  {
    id: "add-on",
    title: msg`Krótki dodatek po innym quizie`,
    text: msg`Ok. 10 pytań na końcu dowolnego quizu myPolitics - kilka minut więcej.`,
  },
];

// The answers of the working question on the phone.
export const EDU_SURVEY_SAMPLE_ANSWERS = [
  msg`Bardzo prawdopodobne`,
  msg`Raczej prawdopodobne`,
  msg`Raczej mało prawdopodobne`,
  msg`Bardzo mało prawdopodobne`,
];
