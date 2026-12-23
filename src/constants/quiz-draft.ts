import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { OrientationType } from "@/types/orientation";

import type {
  AnswerStepDefinition,
  AxisKindDefinition,
  OrientationKindDefinition,
  QuestionKindDefinition,
  QuizDraftIssueCode,
  QuizDraftKeyTables,
} from "@/types/quiz-draft";
import type { SurveyAnswerKind } from "@/types/survey";

// The version of the quiz draft shape. Every change of the shape raises it and
// ships a migration step, so a draft saved before still opens.
export const QUIZ_DRAFT_SCHEMA_VERSION = 1;

export const QUIZ_DRAFT_STATUSES = ["draft", "in_review", "approved"] as const;

export const QUIZ_DRAFT_SOURCES = ["api", "file", "copy"] as const;

// The type a draft's asset gets for an image the browser has no file of: the
// address says nothing certain about it.
export const QUIZ_IMAGE_URL_MIME = "image/*";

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
    // An emoji avatar (its characters); it is drawn instead of the style.
    "avatar.emoji": { list: "config", kind: "text", maxLength: 64 },
    "avatar.preset": {
      list: "config",
      kind: "choice",
      options: AVATAR_PRESETS,
    },
    "avatar.part.*": { list: "config", kind: "text" },
    "avatar.color.*": { list: "config", kind: "text" },
    image: { list: "config", kind: "url" },
    // The id of an icon of the app's set (`ORIENTATION_ICONS`); it is drawn
    // instead of the image.
    icon: { list: "config", kind: "text" },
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

// How the app's types of an orientation read from the API become the kinds
// of the draft.
export const API_ORIENTATION_KINDS: Record<string, string> = {
  party: "organisation", // a candidate published as a party stays here on import; the author may change it
  ideology: "idea",
  identity: "identity",
  compass: "pole",
  character: "character",
  value: "value",
  style: "style",
  place: "place",
  other: "other",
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
  character: "character",
  value: "value",
  style: "style",
  place: "place",
  other: "other",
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

// What a quiz must have before it can be sent for review.
export const MIN_QUESTIONS_TO_SEND = 3;
export const MIN_ANSWERS_PER_QUESTION = 2;

// Over one of these the to-do list warns. Only the limit of result modules
// blocks sending, as the API refuses more of them.
export const QUIZ_DRAFT_LIMITS = {
  questions: 500,
  answersPerQuestion: 12,
  orientations: 100,
  axes: 20,
  categories: 30,
  resultModules: 50,
} as const;

// The longest text of a result module, in one language, that the API takes.
export const MODULE_TEXT_MAX_LENGTH = 5000;

// What each result module type needs before the quiz can be sent: how many
// orientations and how many axes it must point at, and the axis kinds that
// must be among those axes.
export const RESULT_MODULE_REQUIREMENTS: Record<
  string,
  { orientations: number; axes: number; axisKinds?: readonly string[] }
> = {
  header: { orientations: 1, axes: 0 },
  single_axis: { orientations: 1, axes: 0 },
  double_axis: { orientations: 0, axes: 1 },
  multi_axis: { orientations: 0, axes: 1 },
  horizontal_bar: { orientations: 1, axes: 0 },
  nolan_chart: {
    orientations: 0,
    axes: 2,
    axisKinds: ["compass_x", "compass_y"],
  },
  archetype: { orientations: 1, axes: 0 },
  traits: { orientations: 1, axes: 0 },
};

export const QUIZ_DRAFT_ISSUE_MESSAGES: Record<
  QuizDraftIssueCode,
  MessageDescriptor
> = {
  "quiz.title": msg`Wpisz tytuł quizu`,
  "orientations.none": msg`Dodaj orientację`,
  "questions.few": msg`Dodaj pytania (min. 3)`,
  "question.text": msg`Wpisz treść pytania`,
  "question.answers": msg`Dodaj odpowiedzi`,
  "answer.text": msg`Wpisz treść odpowiedzi`,
  "question.unmatched": msg`Żadna odpowiedź nie wpływa na wynik`,
  "axis.side": msg`Uzupełnij oś`,
  "modules.none": msg`Dodaj moduł wyników`,
  "header.orientations": msg`Wskaż orientacje w nagłówku`,
  "module.references": msg`Uzupełnij moduł wyników`,
  "limit.questions": msg`Quiz ma bardzo dużo pytań`,
  "limit.answers": msg`Pytanie ma bardzo dużo odpowiedzi`,
  "limit.orientations": msg`Quiz ma bardzo dużo orientacji`,
  "limit.axes": msg`Quiz ma bardzo dużo osi`,
  "limit.categories": msg`Quiz ma bardzo dużo kategorii`,
  "limit.modules": msg`Quiz ma bardzo dużo modułów wyników`,
  "review.translation": msg`Brakuje tłumaczenia`,
  "review.language": msg`Język domyślny musi być jednym z języków quizu`,
  "review.categories": msg`Dodaj drugą kategorię albo usuń jedyną`,
  "review.reference": msg`Wskazuje kategorię lub orientację, której nie ma w quizie`,
  "review.other": msg`Do poprawy przed wysłaniem`,
};
