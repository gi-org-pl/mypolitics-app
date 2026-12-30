import type { MessageDescriptor } from "@lingui/core";

import type { LegalSummaryIconName } from "@/types/legal";
import type { QuizCardEntry } from "@/types/quiz-catalogue";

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

// A scenario as its card on the guide page shows it: the scenario, the card
// of its quiz once the quiz is published, and the addresses of its two files
// once they are uploaded.
export interface EduScenarioCard {
  scenario: EduScenario;
  quiz?: QuizCardEntry;
  scenarioUrl?: string;
  worksheetUrl?: string;
}

// A short point of a page of the section, drawn as a card: an icon, a
// heading and a sentence.
export interface EduCardItem {
  id: string;
  icon: LegalSummaryIconName;
  heading: MessageDescriptor;
  text: MessageDescriptor;
}

// Whether the survey can be started from its page, and where it starts.
export type EduSurveyState =
  | { state: "info" }
  | { state: "live"; startPath: string };
