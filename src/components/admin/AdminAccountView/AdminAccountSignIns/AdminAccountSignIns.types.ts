import type { AccountSignIn, AdminAccountActivityState } from "@/types/admin";

export interface AdminAccountSignInsProps {
  state: AdminAccountActivityState<AccountSignIn>;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}
