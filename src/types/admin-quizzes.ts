import type {
  AdminFailure,
  SurveyReviewStatus,
  SurveyType,
} from "@/types/admin";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import type { QuizSpecialTag, QuizTag } from "@/types/quiz-tags";

// A version of a quiz in the panel's list: what the review queue says about
// it, with its tags told apart, and the facts of its card where the API
// gives them.
export interface AdminQuizEntry {
  id: string;
  title: string;
  status: SurveyReviewStatus;
  isPublic: boolean; // whether the public list shows it once published
  type?: SurveyType; // undefined: a type the app does not know yet
  topics: QuizTag[];
  specialTags: QuizSpecialTag[];
  slugs: string[]; // the main one first
  takenOverSlugs?: string[]; // without its own: what it gets from its previous version once published
  ownerAccountId?: string; // the account that sent it
  previousVersionId?: string;
  createdAt: string; // ISO timestamp
  card?: QuizListEntry; // its picture, questions and solves; only an admin gets them
}

// The versions of one project, which the list shows as one quiz.
export interface AdminQuizProject {
  key: string;
  versions: AdminQuizEntry[]; // newest first
  liveId?: string; // the version people take
  hasNewVersion: boolean; // one waits for a review while another is live
  takers?: number; // how many times the project was solved
}

// Reading every quiz of the panel.
export type AdminQuizProjectsOutcome =
  | {
      kind: "listed";
      projects: AdminQuizProject[];
      hasCards: boolean; // whether the API gave the pictures, questions and solves
    }
  | AdminFailure;

// A project as a row of the list, with the version that stands for it there.
export interface AdminQuizListRow {
  project: AdminQuizProject;
  front: AdminQuizEntry;
}

// The status tabs of the list, kept in the address.
export type AdminQuizTab =
  "in-review" | "approved" | "draft" | "closed" | "all";

export type AdminQuizSort =
  "newest" | "oldest" | "most-solved" | "least-solved" | "title" | "title-desc";

// What a quiz may still lack.
export type AdminQuizGap = "address" | "topic";

// What narrows and orders the panel's list, kept in the address. Within a
// group a quiz needs one of the chosen options; none chosen lets every quiz
// through.
export interface AdminQuizFilters {
  tab: AdminQuizTab;
  query: string; // the title or an address contains it
  topics: QuizTag[];
  specialTags: QuizSpecialTag[];
  types: SurveyType[];
  gaps: AdminQuizGap[];
  sort: AdminQuizSort;
  page: number; // from 1
}

// How many rows each tab holds, and how many each option of a filter would
// list.
export interface AdminQuizCounts {
  tabs: Record<AdminQuizTab, number>;
  topics: Partial<Record<QuizTag, number>>;
  specialTags: Partial<Record<QuizSpecialTag, number>>;
  types: Partial<Record<SurveyType, number>>;
  gaps: Partial<Record<AdminQuizGap, number>>;
}

// A page of the list, with the counts of the whole of it.
export interface AdminQuizListing {
  rows: AdminQuizListRow[];
  resultCount: number;
  page: number; // from 1, never past the last one
  totalPages: number;
  counts: AdminQuizCounts;
}
