import type {
  AccountRole,
  AccountStatus,
  AdminAccountFilters,
  AdminAccountsOutcome,
} from "@/types/admin";

export interface AdminAccountListProps {
  outcome?: AdminAccountsOutcome; // undefined while the first page is read
  isUpdating: boolean; // the next page is read; the outcome is the last one
  filters: AdminAccountFilters;
  onSearchChange: (search: string) => void;
  onStatusChange: (status?: AccountStatus) => void;
  onRoleChange: (role?: AccountRole) => void;
  onPageChange: (page: number) => void;
  onRetry: () => void; // read the page again
}
