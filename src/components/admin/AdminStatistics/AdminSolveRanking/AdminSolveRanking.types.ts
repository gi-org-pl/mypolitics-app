import type { RankedQuiz } from "@/types/admin-statistics";

export interface AdminSolveRankingProps {
  ranking: readonly RankedQuiz[]; // the most solved first
}
