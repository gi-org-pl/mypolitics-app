import type {
  AdminStatisticsState,
  StatisticsType,
} from "@/types/admin-statistics";

export interface AdminStatisticsProps {
  state: AdminStatisticsState;
  type: StatisticsType;
  onTypeChange: (type: StatisticsType) => void;
  onRetry: () => void;
}
