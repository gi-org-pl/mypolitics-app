import type { RankedQuiz } from "@/types/admin-statistics";

export interface AdminSolveRankingRowProps {
  quiz: RankedQuiz;
  highest: number; // the solves of the first quiz, whose bar is the longest
}
