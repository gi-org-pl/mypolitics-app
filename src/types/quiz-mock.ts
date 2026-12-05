// The mocks of whole quizzes: quizzes of the old site that are not in the API
// yet, served in the browser in the API's own shapes when the build has
// `VITE_QUIZ_MOCKS=true`.

// The files of one quiz of the old site: the export of quiz-conversion-bot and
// the effects of its questions. Both are checked when they are loaded.
export interface LegacyQuizFiles {
  quiz: unknown;
  effects: unknown;
}

// A quiz the mock serves. The identifiers of its survey and project come from
// the Mongo identifier of its survey (`toMockId`), so a request can be told
// apart without loading the quiz.
export interface MockedQuizSource {
  legacySurveyId: string;
  load: () => Promise<LegacyQuizFiles>;
}

// The replies are written as the API sends them: every field the API has, in
// its own names, with null where it has none.

export interface MockOrientationReply {
  id: string;
  type: "IDEOLOGY" | "PARTY" | "IDENTITY" | "COMPASS";
  generalName: string | null;
  description: string | null;
  color: string | null;
  logoUrl: string | null;
  avatar: null;
  explanation: string | null;
  linkedOrientations: string[];
  surveyId: string;
}

export interface MockCategoryReply {
  id: string;
  name: string | null;
  weight: number;
}

export interface MockAxisReply {
  id: string;
  name: string | null;
  type: string;
  description: string | null;
  positiveOrientations: string[];
  negativeOrientations: string[];
}

export interface MockAnswerReply {
  id: string;
  text: string;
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

export interface MockResultReply {
  id: string;
  surveyId: string;
  results: {
    orientations: { id: string; points: number; maxPossible: number }[];
  };
  answers: { questionId: string; answerId: string }[];
  prioritizedCategories: { id: string }[];
}

// A quiz of the old site in the API's shapes.
export interface MockedQuiz {
  surveyId: string;
  projectId: string;
  project: MockProjectReply;
  survey: MockSurveyReply;
}

// A request of the API the mock may answer: a read of a project, a survey,
// the result sections of a survey or a result - by the identifier in its
// path - or the creation of a result.
export type MockRoute =
  | { kind: "project" | "survey" | "sections" | "result"; id: string }
  | { kind: "create-result" };
