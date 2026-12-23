import type { AvatarValue } from "@/types/avatar";
import type {
  ApiOrientationType,
  ApiPossibleAnswerType,
} from "@/types/survey-publish";

// The mocks of whole quizzes: quizzes of the old site that are not in the API
// yet, served in the browser in the API's own shapes when the build has
// `VITE_QUIZ_MOCKS=true`.

// A value a quiz of the old site gives some of its orientations in its
// bundle, by orientation type, then by the orientation's Polish name.
export type QuizBundleByOrientation<Value> = Partial<
  Record<ApiOrientationType, Readonly<Record<string, Value>>>
>;

// The avatars in place of the images.
export type QuizBundleAvatars = QuizBundleByOrientation<AvatarValue>;

// The images in place of the old site's pictures, by their full addresses:
// files of the asset library.
export type QuizBundleImages = QuizBundleByOrientation<string>;

// The colours, as ids of the orientation palette.
export type QuizBundleColors = QuizBundleByOrientation<number>;

// The corrected names, in Polish, in place of the names the old site's data
// holds; keyed by those old names.
export type QuizBundleNames = QuizBundleByOrientation<string>;

// The descriptions of a quiz of the old site that it lacks or that are
// rewritten: its own, on its landing page, and those of its orientations, in
// Polish.
export interface QuizBundleDescriptions {
  quiz?: string;
  orientations?: QuizBundleByOrientation<string>;
}

// The changes a quiz the app takes from the API gets in its bundle
// (`toApiQuizBundle`) over what the API holds: the new name of an axis, by
// the axis's identifier, the new Polish name of an orientation, packed as the
// API holds it, by the orientation's identifier, and the answers whose points
// go to another orientation.
export interface ApiQuizBundleOverrides {
  axisNames?: Readonly<Record<string, string>>;
  orientationNames?: Readonly<Record<string, string>>;
  answerPoints?: readonly AnswerPointsMove[];
}

// The points of the answers named, by their identifiers in the export, moved
// from one orientation to another; the weight of each answer stays.
export interface AnswerPointsMove {
  from: string;
  to: string;
  answerIds: readonly string[];
}

// The files of one quiz of the old site: the export of quiz-conversion-bot and
// the effects of its questions. Its upload bundle is made from them
// (`toQuizBundle`); both are checked then.
export interface LegacyQuizFiles {
  quiz: unknown;
  effects: unknown;
}

// A quiz the mock serves: the Mongo identifier of its survey on the old site,
// which the identifiers of its survey and project are made from (`toMockId`),
// so a request can be told apart without loading the quiz, and the loader of
// its upload bundle, which is checked when it is loaded.
export interface MockedQuizSource {
  legacySurveyId: string;
  load: () => Promise<unknown>;
}

// The replies are written as the API sends them: every field the API has, in
// its own names, with null where it has none.

export interface MockOrientationReply {
  id: string;
  type: ApiOrientationType;
  generalName: string | null;
  description: string | null;
  color: string | null;
  logoUrl: string | null;
  avatar: string | null;
  explanation: string | null;
  longDescription: string | null;
  slogan: string | null;
  website: string | null;
  isHidden: boolean;
  isOfficial: boolean;
  linkedOrientations: string[];
  surveyId: string;
}

export interface MockCategoryReply {
  id: string;
  name: string | null;
  weight: number;
  isHidden: boolean;
}

export interface MockAxisReply {
  id: string;
  name: string | null;
  type: string;
  description: string | null;
  positiveOrientations: string[];
  negativeOrientations: string[];
  categoryId: string | null;
  isMain: boolean;
}

export interface MockAnswerReply {
  id: string;
  text: string;
  type: ApiPossibleAnswerType;
  weight: number;
  questionId: string;
  orientationIds: string[];
}

export interface MockQuestionReply {
  id: string;
  surveyId: string;
  categoryId: string | null;
  text: string;
  explanation: string | null;
  answerType: "AGREE_OR_DISAGREE" | "ONE_OF_MANY";
  status: "LIVE";
  possibleAnswers: MockAnswerReply[];
}

export interface MockSurveyReply {
  id: string;
  slugs: string[];
  title: string | null;
  description: string | null;
  createdAt: string | null;
  type: string;
  isPublic: boolean;
  logoUrl: string | null;
  imageUrl: string | null;
  averageFinishTime: number | null;
  projectId: string;
  version: string | null;
  algorithm: string;
  authors: [];
  defaultLanguage: string;
  supportedLanguages: string[];
  orientations: MockOrientationReply[];
  categories: MockCategoryReply[];
  axis: MockAxisReply[];
  questions: MockQuestionReply[];
}

export interface MockProjectReply {
  id: string;
  name: string | null;
  latestSurveyId: string;
  createdAt: string | null;
  totalSolvedSurveys: number;
  surveys: {
    id: string;
    title: string | null;
    algorithm: string;
    version: string | null;
    createdAt: string | null;
    defaultLanguage: string;
  }[];
  defaultLanguage: string;
  supportedLanguages: string[];
}

// A result section as `GET /v1/survey/{id}/result-sections` sends it: its
// texts in the language asked for, a text not written in it left out.
export interface MockResultSectionReply {
  id: string;
  type: string;
  position: number;
  column: string;
  orientationIds: string[];
  axisIds: string[];
  config: { key: string; value: string | number }[];
  copies: { key: string; value: string }[];
}

export interface MockResultReply {
  id: string;
  surveyId: string;
  results: {
    orientations: { id: string; points: number; maxPossible: number }[];
  };
  answers: { questionId: string; answerId: string }[];
  prioritizedCategories: { id: string }[];
}

// A quiz of the old site in the API's replies, in the language it is written
// in.
export interface MockedQuiz {
  surveyId: string;
  projectId: string;
  project: MockProjectReply;
  // The API is sent the tags of a quiz once its survey is created.
  survey: MockSurveyReply & { tags: string[] };
  sections: MockResultSectionReply[];
}

// A request of the API the mock may answer: a read of a project, a survey,
// the result sections of a survey or a result - by the identifier in its
// path, or by a slug for a survey, which the API is asked for first - or the
// creation of a result.
export type MockRoute =
  | { kind: "project" | "survey" | "sections" | "result"; id: string }
  | { kind: "create-result" };
