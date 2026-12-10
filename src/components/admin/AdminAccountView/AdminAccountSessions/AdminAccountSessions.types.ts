import type { AccountSession, AdminAccountActivityState } from "@/types/admin";

export interface AdminAccountSessionsProps {
  state: AdminAccountActivityState<AccountSession>;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
