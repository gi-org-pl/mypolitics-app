import type { MessageDescriptor } from "@lingui/core";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// What only the educational section knows about one of its quizzes: its
// name and the line of its card. The rest - colours, orientations, facts -
// is read from the quiz like the catalogue's (`QUIZ_CATALOGUE_DATA`).
export type EduQuizOwn = Pick<
  QuizCatalogueEntry,
  "slug" | "name" | "description" | "logoUrl"
>;

// The two groups of the section: the programme's own quizzes and those made
// by partner organisations.
export type EduQuizGroup = "programme" | "partners";

// A file of the guide page. A file has no address until it is uploaded, and
// is not listed until then.
export interface EduDownload {
  id: string;
  name: MessageDescriptor;
  format: "PDF" | "ZIP";
  sizeBytes?: number;
  url?: string; // on https://assets.mypolitics.pl/mypolitics/edu/
}

// A lesson scenario of the guide: what it is about, for whom, how long, the
// quiz it is built on and its two files.
export interface EduScenario {
  id: string;
  title: MessageDescriptor;
  topic: MessageDescriptor;
  audience: MessageDescriptor;
  minutes: number;
  quizSlug?: string; // absent until the quiz is published
  scenarioFileId: string;
  worksheetFileId: string;
}

// Whether the survey can be started from its page, and where it starts.
export type EduSurveyState =
  | { state: "info" }
  | { state: "live"; startPath: string };
