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

import { QUIZ_PROJECT_IDS as API_QUIZ_PROJECT_IDS } from "./quiz";

// The quizzes that are not in the API yet - those of the old site and those
// of the educational section, made as drafts - and are answered by the mock
// in a build with VITE_QUIZ_MOCKS=true while the API has no published quiz at
// their slug, from their slug to the identifier of the project the mock makes
// for them (their data is `TEMPORARY_MOCKED_QUIZZES` in
// `src/services/api/temporary-quiz-data/`).
export const MOCKED_QUIZ_PROJECT_IDS: Record<string, string> = {
  "wyborczy-2023": "64ff8941-0de1-4e01-8720-325717000001",
  "warszawski-radar-wyborczy": "6604a631-7ccf-4d00-8008-1658cf000001",
  "eurowyborczy-2024": "664b9e84-21aa-4a90-8007-ed7bdd000001",
  "polityka-usa": "604d5c72-4cb5-45b0-8006-901e9b000001",
  "2137values": "6050b1e9-4cb5-45b0-8006-bdebdf000001",
  "600-pytan": "604cdf35-6ab3-48a0-8007-55286e000001",
  "polskie-lata-90": "604d27cc-4e81-4ee0-8006-4fc505000001",
  "kraje-starozytne": "606d83eb-9e9c-4380-8006-447f27000001",
  "preferencje-muzyczne": "606b01d0-9e9c-4380-8006-17c2d2000001",
  "test-meskosci": "60683ab9-9e9c-4380-8006-f2db00000001",
  filozoficzny: "606cc9a7-9e9c-4380-8006-36dd8e000001",
  "orientacja-seksualna": "604f4ee0-4cb5-45b0-8006-aa9a8b000001",
  europe: "2c095092-26c4-447c-8bbb-ea7ae1000001",
  "local-government": "80b856df-bff4-4463-8fbe-446a4f000001",
  history: "36aaa85d-e49e-4419-8d82-e0addd000001",
  "civil-defence-in-a-crisis": "f739ac89-f712-4402-86bd-bf1a5b000001",
  "witkacy-uncovered": "ed4ddcf3-6e36-4480-8da2-c2163e000001",
  "small-gesture-big-change": "122193db-9d69-44bf-8bbe-515c76000001",
  "world-leaders": "4e2da3cc-a232-44b7-8c85-078b88000001",
  "do-you-know-poland": "7be016d3-dff8-447d-8a89-9da7c0000001",
  "us-states": "69c0871a-f458-4476-89b4-10d2e9000001",
  "youth-councillor-in-practice": "3e562f75-2d98-4432-86a6-e36041000001",
};

// Every quiz the app can open, from its slug to the identifier of its
// project: the quizzes with a project in the API (`API_QUIZ_PROJECT_IDS`,
// `src/constants/quiz.ts`, which also lists the pages to prerender and the
// sitemap), and the mocked quizzes only in a build with the mocks; in any
// other their slugs are unknown.
export const QUIZ_PROJECT_IDS: Record<string, string> = {
  ...API_QUIZ_PROJECT_IDS,
  ...(import.meta.env.VITE_QUIZ_MOCKS === "true"
    ? MOCKED_QUIZ_PROJECT_IDS
    : {}),
};

// The seven phases of a session, in their fixed order.
export const SURVEY_PHASES: readonly SurveyPhase[] = [
  "category-select",
  "questions",
  "checkpoints",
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
// until it has one.
export const SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE: Record<
  string,
  ReadonlyMap<string, SurveyAnswerKind>
> = {
  // Every wording of a scale question in the quizzes of the API.
  pl: new Map([
    ["zdecydowanie za", "strongly-agree"],
    ["częściowo za", "agree"],
    ["za", "agree"],
    ["częściowo przeciw", "disagree"],
    ["przeciw", "disagree"],
    ["zdecydowanie przeciw", "strongly-disagree"],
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

export const DEMOGRAPHICS_MIN_AGE = 13;
export const DEMOGRAPHICS_MAX_AGE = 99;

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
// There is no "under 18" value: the age list has one value per year.
export const DEMOGRAPHICS_VALUES: Record<
  DemographicsFieldId,
  readonly string[]
> = {
  age: Array.from(
    { length: DEMOGRAPHICS_MAX_AGE - DEMOGRAPHICS_MIN_AGE + 1 },
    (_, index) => String(DEMOGRAPHICS_MIN_AGE + index),
  ),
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

// Reading a result until it is calculated: the pause between the answer to
// one read and the next read, and how long the reads go on before the wait
// gives up.
export const RESULT_READ_INTERVAL_MS = 1000;
export const RESULT_WAIT_MS = 30_000;

// The record of a quiz is kept under `${key}:${surveyId}`.
export const SURVEY_SESSION_STORAGE_KEY = "mypolitics:survey-session";
export const SURVEY_SESSION_VERSION = 1;

// The answer to the first question of a quiz that another page took - the
// home page asks the identity quiz's first question - is kept under
// `${key}:${projectId}` until the quiz's session takes it.
export const SURVEY_HANDED_OVER_ANSWER_STORAGE_KEY =
  "mypolitics:survey-handed-over-answer";

// How long the record of a quiz is kept after its last change: a quiz left
// unfinished for longer starts over. Every answer renews it.
export const SURVEY_SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
