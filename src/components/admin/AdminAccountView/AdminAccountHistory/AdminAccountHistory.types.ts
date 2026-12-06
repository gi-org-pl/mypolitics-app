import type { AdminAccountHistoryState } from "@/types/admin";

export interface AdminAccountHistoryProps {
  state: AdminAccountHistoryState;
  accountId: string;
  accountName: string; // the account of the view, as the history names it
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
