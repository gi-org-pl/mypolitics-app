import type { SurveyType } from "@/types/admin";
import type { AdminQuizListRow } from "@/types/admin-quizzes";

// How many times something was solved on each of the last days, the oldest
// first. A day is a full 24 hours; the last of them ends at `to`.
export interface DailySolves {
  to: string; // ISO timestamp
  counts: readonly number[];
}

// The solves of the quizzes of one project and type. The quizzes without a
// project are counted together.
export interface DailySolvesSeries {
  projectId?: string;
  type?: SurveyType; // undefined: a type the app does not know yet
  counts: readonly number[];
}

export interface DailySolvesReport {
  to: string; // ISO timestamp
  series: readonly DailySolvesSeries[];
}

export type DailySolvesOutcome =
  { kind: "read"; report: DailySolvesReport } | { kind: "failed" };

// How many times a quiz, or all of them, was solved: ever, when that is
// known, and lately.
export interface SolveCounts {
  total?: number;
  month: number; // the last 30 days
  week: number;
  day: number; // the last 24 hours
}

// The type the statistics are narrowed to.
export type StatisticsType = SurveyType | "all";

export interface RankedQuiz extends AdminQuizListRow {
  solves: number;
}

// What the statistics of the panel show.
export interface AdminStatisticsData {
  counts: SolveCounts;
  daily: DailySolves;
  ranking: RankedQuiz[]; // the most solved first
}

// How many times one quiz was solved, all its versions together.
export interface ProjectStatistics {
  counts: SolveCounts;
  daily: DailySolves;
}

export type ProjectStatisticsOutcome =
  { kind: "ready"; statistics: ProjectStatistics } | { kind: "failed" };

export type ProjectStatisticsState =
  { kind: "loading" } | ProjectStatisticsOutcome;

export type AdminStatisticsState =
  | { kind: "loading" }
  | { kind: "failed" }
  | { kind: "ready"; statistics: AdminStatisticsData };
