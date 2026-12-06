import type { ResolvedResult } from "@/types/results";

export interface SurveyDebugLeaderProps {
  resolved: Pick<ResolvedResult, "leader" | "header">;
}
