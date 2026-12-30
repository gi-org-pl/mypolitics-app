import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { SURVEY_TYPE_OPTIONS } from "@/constants/admin-quizzes";
import type { StatisticsType } from "@/types/admin-statistics";

// The endpoint of the solves of every quiz day by day, public in the API.
export const DAILY_SOLVES_ENDPOINT = "/v1/survey/stats/daily";

// What the statistics can be narrowed to; the first is the default.
export const STATISTICS_TYPE_OPTIONS: readonly {
  value: StatisticsType;
  label: MessageDescriptor;
}[] = [{ value: "all", label: msg`Wszystkie` }, ...SURVEY_TYPE_OPTIONS];

// How many quizzes the ranking of the panel has.
export const RANKED_QUIZ_COUNT = 10;

// How many days the API counts the solves over.
export const SOLVE_DAYS = 90;
