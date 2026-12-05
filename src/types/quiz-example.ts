import type { Orientation } from "@/types/orientation";
import type { QuizResult, ResolvedResult } from "@/types/results";

// One example result of a quiz's landing page: a random answer set of the
// quiz, scored and resolved as a taker's would be.
export interface QuizExample {
  seed: number;
  leader?: Orientation; // the result's top identity, or the top of its first ranking; absent when nothing leads
  result: QuizResult;
  resolved: ResolvedResult;
}
