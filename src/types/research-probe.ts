import type { Survey } from "@/types/survey";

// The look for the survey of a study. An enum, like SurveyLoadStatus.
export const ProbeLookupStatus = {
  Pending: "pending",
  Found: "found",
  Missing: "missing",
} as const;

export type ProbeLookup =
  | { status: typeof ProbeLookupStatus.Pending }
  | { status: typeof ProbeLookupStatus.Found; survey: Survey }
  | { status: typeof ProbeLookupStatus.Missing };
