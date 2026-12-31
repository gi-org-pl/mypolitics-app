import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { DeclaredGender } from "@/types/orientation";
import type {
  DemographicsFieldId,
  EducationLevel,
  ResidenceAreaSize,
  SurveyAnswerKind,
  SurveyPhase,
  SurveySessionConfig,
} from "@/types/survey";
import { getResultLinkUrl } from "@/utils/survey/email-capture/getResultLinkUrl";

// The phases with questions to come: there is progress to save, and there are
// options to choose about.
export const INFO_PHASES: readonly SurveyPhase[] = [
  "category-select",
  "questions",
  "checkpoints",
];

// The phases of a session, in their fixed order.
export const SURVEY_PHASES: readonly SurveyPhase[] = [
  "category-select",
  "questions",
  "checkpoints",
  "probe-offer",
  "probe",
  "demographics-check",
  "demographics",
  "email-capture",
  "results-calculation",
  "short-results",
];

// Category select: the share of the visible categories of a quiz that may be
// picked, and the fewest visible categories the select is shown for.
export const MAX_CATEGORIES_RATIO = 0.5;
export const MIN_CATEGORIES_FOR_SELECT = 2;

export const ADULT_AGE = 18;

// The kinds in the order their answers are drawn: the scale, then the rest.
export const SURVEY_ANSWER_KINDS: readonly SurveyAnswerKind[] = [
  "strongly-agree",
  "agree",
  "disagree",
  "strongly-disagree",
  "custom",
];

// The API has no field for the step of the scale. A possible answer is an
// identifier, a text, a weight and orientations, and neither its place among
// the answers nor its weight tells the steps apart. So the step is read from
// the text, trimmed and in lower case: one table of wordings per language the
// app is in. A new language of the app needs its table here, and a test fails
// until it has one. The first wording of a step is the one it is published
// with.
export const SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE: Record<
  string,
  ReadonlyMap<string, SurveyAnswerKind>
> = {
  // Every wording of the scale in the quizzes of the API, and its near
  // variants.
  pl: new Map([
    ["zdecydowanie za", "strongly-agree"],
    ["częściowo za", "agree"],
    ["za", "agree"],
    ["raczej za", "agree"],
    ["częściowo przeciw", "disagree"],
    ["przeciw", "disagree"],
    ["raczej przeciw", "disagree"],
    ["zdecydowanie przeciw", "strongly-disagree"],
    ["zdecydowanie się zgadzam", "strongly-agree"],
    ["zdecydowanie zgadzam się", "strongly-agree"],
    ["raczej się zgadzam", "agree"],
    ["raczej zgadzam się", "agree"],
    ["zgadzam się", "agree"],
    ["nie zgadzam się", "disagree"],
    ["raczej się nie zgadzam", "disagree"],
    ["raczej nie zgadzam się", "disagree"],
    ["zdecydowanie się nie zgadzam", "strongly-disagree"],
    ["zdecydowanie nie zgadzam się", "strongly-disagree"],
  ]),
  // "Agree" and "Disagree" are in quizzes of the API. No quiz is in English
  // yet, so the strong steps are the names the scale has in English.
  en: new Map([
    ["strongly agree", "strongly-agree"],
    ["agree", "agree"],
    ["disagree", "disagree"],
    ["strongly disagree", "strongly-disagree"],
  ]),
};

// Every wording of every language. The language a quiz was asked for is not
// looked at: an author writes the answers in the words they choose, and
// quizzes in Polish have answers in English.
//
// A wording that is not here makes its answer a custom one: it is drawn with
// its own text, can be picked and is handed in like any other - it only loses
// the look and the place of its step.
export const SURVEY_SCALE_ANSWER_KINDS: ReadonlyMap<string, SurveyAnswerKind> =
  new Map(
    Object.values(SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE).flatMap((kinds) => [
      ...kinds,
    ]),
  );

export const DEMOGRAPHICS_FIELD_IDS: readonly DemographicsFieldId[] = [
  "age",
  "gender",
  "residenceAreaSize",
  "education",
];

// The ages a quiz stored before the age was asked as a range: one per year.
export const DEMOGRAPHICS_MIN_AGE = 13;
export const DEMOGRAPHICS_MAX_AGE = 99;

// The age is asked as a range and handed in as its code. The codes start at
// 101 because the API takes any whole number from 13 to 120 as an age, and
// the rows stored so far hold the exact ages this app offered, up to 99. A
// code cannot be taken for one of those. `oldest` is the oldest age of its
// range.
export const DEMOGRAPHICS_AGE_RANGES: readonly {
  code: string;
  label: MessageDescriptor;
  oldest: number;
}[] = [
  { code: "101", label: msg`15 lat lub mniej`, oldest: 15 },
  { code: "102", label: msg`16-17 lat`, oldest: 17 },
  { code: "103", label: msg`18-29 lat`, oldest: 29 },
  { code: "104", label: msg`30-39 lat`, oldest: 39 },
  { code: "105", label: msg`40-49 lat`, oldest: 49 },
  { code: "106", label: msg`50-59 lat`, oldest: 59 },
  {
    code: "107",
    label: msg`60 lat lub więcej`,
    oldest: Number.POSITIVE_INFINITY,
  },
];

export const DEMOGRAPHICS_GENDERS: readonly DeclaredGender[] = [
  "female",
  "male",
  "other",
  "prefer_not_to_share",
];

export const DEMOGRAPHICS_RESIDENCE_AREA_SIZES: readonly ResidenceAreaSize[] = [
  "village",
  "city_below_50k",
  "city_below_200k",
  "city_below_500k",
  "city_over_500k",
];

export const DEMOGRAPHICS_EDUCATION_LEVELS: readonly EducationLevel[] = [
  "primary",
  "basic_vocational",
  "secondary",
  "higher",
];

// The values the API accepts, in the order they are shown, and nothing else.
export const DEMOGRAPHICS_VALUES: Record<
  DemographicsFieldId,
  readonly string[]
> = {
  age: DEMOGRAPHICS_AGE_RANGES.map(({ code }) => code),
  gender: DEMOGRAPHICS_GENDERS,
  residenceAreaSize: DEMOGRAPHICS_RESIDENCE_AREA_SIZES,
  education: DEMOGRAPHICS_EDUCATION_LEVELS,
};

// Where the request for the result link goes: a value of the build, read once
// when the app starts. Absent unless the build has an `https` address.
export const RESULT_LINK_URL: string | undefined = getResultLinkUrl(
  import.meta.env.VITE_RESULTS_EMAIL_URL,
);
export const RESULT_LINK_TIMEOUT_MS = 10_000;

// Names the consent text of the e-mail card. It changes whenever that text
// changes, in the same commit.
export const EMAIL_CONSENT_WORDING = "marketing-v1";
export const EMAIL_MAX_LENGTH = 254;

// The one switch for the e-mail phase: on when the endpoint is configured.
export const SURVEY_SESSION_CONFIG: SurveySessionConfig = {
  isEmailSendingSetUp: RESULT_LINK_URL !== undefined,
};

// How long the hand-in of a quiz is waited for.
export const CREATE_RESULT_TIMEOUT_MS = 10_000;

// Reading a result until it is calculated: the pause between the answer to
// one read and the next read, and how long the reads go on before the wait
// gives up.
export const RESULT_READ_INTERVAL_MS = 1000;
export const RESULT_WAIT_MS = 30_000;

// How many reads may find a result stored and not calculated before the app
// calculates it itself: about ten seconds. The API takes under one (17 results
// measured on 2026-12-30), and the numbers are the same either way.
export const RESULT_WAIT_TRIES = 10;

// How old a stored result is when it is not waited for any more: the pauses
// of one whole wait. So a taker who waited while handing in does not wait
// again on the result page.
export const RESULT_OVERDUE_MS =
  (RESULT_WAIT_TRIES - 1) * RESULT_READ_INTERVAL_MS;

// The record of a quiz is kept under `${key}:${surveyId}`.
export const SURVEY_SESSION_STORAGE_KEY = "mypolitics:survey-session";
export const SURVEY_SESSION_VERSION = 1;

// The answer to the first question of a quiz that another page took - the
// home page asks the identity quiz's first question - is kept under
// `${key}:${projectId}` until the quiz's session takes it.
export const SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY =
  "mypolitics:survey-handed-over-answer";

// The demographics a person gave once, for every later quiz taken in this
// browser: `DemographicsValues` as JSON, always with all four fields.
export const REMEMBERED_DEMOGRAPHICS_STORAGE_KEY = "mypolitics:demographics";

// How long the record of a quiz is kept after its last change: a quiz left
// unfinished for longer starts over. Every answer renews it.
export const SURVEY_SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
