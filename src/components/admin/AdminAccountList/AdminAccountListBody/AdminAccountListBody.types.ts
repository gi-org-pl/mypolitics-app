import type { AdminAccountFilters, AdminAccountsOutcome } from "@/types/admin";

export interface AdminAccountListBodyProps {
  outcome?: AdminAccountsOutcome; // undefined while the first page is read
  isUpdating: boolean; // the next page is read; the outcome is the last one
  filters: AdminAccountFilters;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
