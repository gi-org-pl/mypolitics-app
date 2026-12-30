import type { ProjectStatisticsState } from "@/types/admin-statistics";

export interface AdminQuizStatisticsProps {
  state: ProjectStatisticsState;
  onRetry: () => void;
}
