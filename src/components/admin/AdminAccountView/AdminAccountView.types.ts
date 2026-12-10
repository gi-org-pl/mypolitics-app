import type {
  AccountSession,
  AccountSignIn,
  AccountSuspension,
  AdminAccountActivityState,
  AdminAccountDialog,
  AdminAccountHistoryState,
  AdminAccountNotice,
  AdminAccountState,
} from "@/types/admin";

export interface AdminAccountViewProps {
  state: AdminAccountState;
  history: AdminAccountHistoryState;
  signIns: AdminAccountActivityState<AccountSignIn>;
  sessions: AdminAccountActivityState<AccountSession>;
  suspension?: AccountSuspension; // the one in force, when it is known
  isOwn: boolean; // the admin's own account
  notice?: AdminAccountNotice; // what the last step did
  onRetry: () => void;
  onOpen: (dialog: AdminAccountDialog) => void;
  onHistoryPageChange: (page: number) => void;
  onHistoryRetry: () => void;
  onSignInsPageChange: (page: number) => void;
  onSignInsRetry: () => void;
  onSessionsPageChange: (page: number) => void;
  onSessionsRetry: () => void;
}
