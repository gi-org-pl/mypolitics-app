import type { DebugResult } from "@/types/debug";

export interface SurveyDebugResultProps {
  result: DebugResult;
  done: number; // questions done, answered or skipped
  all: number; // questions of the quiz
}
