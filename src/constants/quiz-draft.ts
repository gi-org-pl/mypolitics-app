import { msg } from "@lingui/core/macro";

import type { OrientationType } from "@/types/orientation";

import type {
  AnswerStepDefinition,
  AxisKindDefinition,
  OrientationKindDefinition,
  QuestionKindDefinition,
  QuizDraftKeyTables,
} from "@/types/quiz-draft";
import type { SurveyAnswerKind } from "@/types/survey";

// The version of the quiz draft shape. Every change of the shape raises it and
// ships a migration step, so a draft saved before still opens.
export const QUIZ_DRAFT_SCHEMA_VERSION = 1;

export const QUIZ_DRAFT_STATUSES = ["draft", "in_review", "approved"] as const;

export const QUIZ_DRAFT_SOURCES = ["api", "file", "copy"] as const;

// Where an asset lives: in the browser store, or at an address after upload.
export const QUIZ_DRAFT_ASSET_SOURCES = ["local:", "https://"] as const;

// A kind is a row of its table, never a code path: a new kind is one more row.
// An orientation of a kind the table does not know is read as `other`.
export const FALLBACK_ORIENTATION_KIND = "other";

export const ORIENTATION_KINDS: Record<string, OrientationKindDefinition> = {
  organisation: {
    label: msg`Organizacja`,
    plural: msg`Organizacje`,
    icon: "building",
  },
  idea: { label: msg`Idea`, plural: msg`Idee`, icon: "bulb" },
  identity: { label: msg`Tożsamość`, plural: msg`Tożsamości`, icon: "person" },
  value: { label: msg`Wartość`, plural: msg`Wartości`, icon: "heart" },
  style: { label: msg`Styl`, plural: msg`Style`, icon: "sparkle" },
  character: { label: msg`Postać`, plural: msg`Postacie`, icon: "star" },
  place: { label: msg`Miejsce`, plural: msg`Miejsca`, icon: "map-pin" },
  pole: { label: msg`Biegun`, plural: msg`Bieguny`, icon: "pole" },
  other: { label: msg`Inne`, plural: msg`Inne`, icon: "dots" },
};

export const AXIS_KINDS: Record<string, AxisKindDefinition> = {
  regular: {
    label: msg`Zwykła oś`,
    sideLimit: 1,
    sideLabels: { start: msg`Lewa strona`, end: msg`Prawa strona` },
    icon: "axis",
  },
  compass_x: {
    label: msg`Pozioma w kompasie`,
    sideLimit: undefined,
    sideLabels: { start: msg`Lewa strona`, end: msg`Prawa strona` },
    icon: "axis-horizontal",
  },
  compass_y: {
    label: msg`Pionowa w kompasie`,
    sideLimit: undefined,
    sideLabels: { start: msg`Dół`, end: msg`Góra` },
    icon: "axis-vertical",
  },
};

export const QUESTION_KINDS: Record<string, QuestionKindDefinition> = {
  single: {
    label: msg`Jednokrotny wybór`,
    answerKeys: ["text", "step", "weight"],
  },
};

// The four steps of the agreement scale. There is no neutral step: an answer
// without a step is a custom answer.
export const ANSWER_STEPS: Record<string, AnswerStepDefinition> = {
  agree_strongly: {
    label: msg`Zdecydowanie się zgadzam`,
    icon: "agree-strongly",
    defaultWeight: 2,
  },
  agree: { label: msg`Zgadzam się`, icon: "agree", defaultWeight: 1 },
  disagree: { label: msg`Nie zgadzam się`, icon: "disagree", defaultWeight: 1 },
  disagree_strongly: {
    label: msg`Zdecydowanie się nie zgadzam`,
    icon: "disagree-strongly",
    defaultWeight: 2,
  },
};

export const CUSTOM_ANSWER_WEIGHT = 1;

// The presets the editor offers. Any other positive number (from an import)
// is kept exactly.
export const ANSWER_WEIGHT_PRESETS = [1, 2, 3, 4] as const;
export const CATEGORY_IMPORTANCE_PRESETS = [0.25, 2 / 3, 1, 2] as const;

export const QUIZ_TITLE_MAX_LENGTH = 120;

const AVATAR_STYLES = ["01", "04", "05"] as const;
const AVATAR_PRESETS = ["m", "f"] as const;

// One table per entity. A key either is listed by its full name, or ends with
// `.*` and covers every key that starts with what comes before it.
export const QUIZ_DRAFT_KEYS: QuizDraftKeyTables = {
  quiz: {
    title: { list: "copies", kind: "text", maxLength: QUIZ_TITLE_MAX_LENGTH },
    description: { list: "copies", kind: "markdown", default: "" },
    "image.banner": { list: "config", kind: "assetId" },
    "image.logo": { list: "config", kind: "assetId" },
    averageFinishTime: { list: "config", kind: "positiveNumber" },
    algorithm: { list: "config", kind: "text", default: "default" },
    official: { list: "config", kind: "boolean", default: false },
  },
  orientation: {
    name: { list: "copies", kind: "text" },
    "name.m": { list: "copies", kind: "text" },
    "name.f": { list: "copies", kind: "text" },
    description: { list: "copies", kind: "text", default: "" },
    fullDescription: { list: "copies", kind: "text", default: "" },
    slogan: { list: "copies", kind: "text", default: "" },
    explanation: { list: "copies", kind: "text", default: "" },
    color: { list: "config", kind: "color" },
    website: { list: "config", kind: "url" },
    "avatar.style": {
      list: "config",
      kind: "choice",
      options: AVATAR_STYLES,
      default: "05",
    },
    "avatar.symbol": { list: "config", kind: "text" },
    "avatar.preset": {
      list: "config",
      kind: "choice",
      options: AVATAR_PRESETS,
    },
    "avatar.part.*": { list: "config", kind: "text" },
    "avatar.color.*": { list: "config", kind: "text" },
    image: { list: "config", kind: "url" },
    "image.m": { list: "config", kind: "url" },
    "image.f": { list: "config", kind: "url" },
    hidden: { list: "config", kind: "boolean", default: false },
    official: { list: "config", kind: "boolean", default: false },
  },
  category: {
    name: { list: "copies", kind: "text" },
    importance: { list: "config", kind: "positiveNumber", default: 1 },
    hidden: { list: "config", kind: "boolean", default: false },
  },
  question: {
    text: { list: "copies", kind: "text" },
    explanation: { list: "copies", kind: "text", default: "" },
  },
  answer: {
    text: { list: "copies", kind: "text" },
    step: {
      list: "config",
      kind: "choice",
      options: Object.keys(ANSWER_STEPS),
    },
    weight: { list: "config", kind: "positiveNumber" },
  },
  axis: {
    name: { list: "copies", kind: "text" },
    description: { list: "copies", kind: "text", default: "" },
    groupLead: { list: "config", kind: "boolean", default: false },
  },
};

// How the types the API sends today become the kinds of the draft.
export const API_ORIENTATION_KINDS: Record<string, string> = {
  party: "organisation", // a candidate stays here on import; the author may change it
  ideology: "idea",
  identity: "identity",
  compass: "pole",
};

export const API_AXIS_KINDS: Record<string, string> = {
  axis: "regular",
  compass_x_axis: "compass_x",
  compass_y_axis: "compass_y",
};

// The kind of answer the app reads from a scale answer's text, as a step.
export const ANSWER_KIND_STEPS: Record<string, string> = {
  "strongly-agree": "agree_strongly",
  agree: "agree",
  disagree: "disagree",
  "strongly-disagree": "disagree_strongly",
};

// The other way: the kinds of the draft as the types the app reads.
export const APP_ORIENTATION_TYPES: Record<string, OrientationType> = {
  organisation: "party",
  idea: "ideology",
  identity: "identity",
  pole: "compass",
};

export const APP_AXIS_TYPES: Record<string, string> = {
  regular: "axis",
  compass_x: "compass_x_axis",
  compass_y: "compass_y_axis",
};

export const STEP_ANSWER_KINDS: Record<string, SurveyAnswerKind> = {
  agree_strongly: "strongly-agree",
  agree: "agree",
  disagree: "disagree",
  disagree_strongly: "strongly-disagree",
};
