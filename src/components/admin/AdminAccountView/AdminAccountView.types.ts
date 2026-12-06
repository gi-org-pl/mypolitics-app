import type {
  AccountSuspension,
  AdminAccountDialog,
  AdminAccountHistoryState,
  AdminAccountNotice,
  AdminAccountState,
} from "@/types/admin";

export interface AdminAccountViewProps {
  state: AdminAccountState;
  history: AdminAccountHistoryState;
  suspension?: AccountSuspension; // the last one, when the history tells it
  isOwn: boolean; // the admin's own account
  notice?: AdminAccountNotice; // what the last step did
  onRetry: () => void;
  onOpen: (dialog: AdminAccountDialog) => void;
  onHistoryPageChange: (page: number) => void;
  onHistoryRetry: () => void;
}
