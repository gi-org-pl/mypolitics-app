import type { AdminQuizOwnerState } from "@/types/admin";

export interface AdminQuizOwnerProps {
  owner: AdminQuizOwnerState;
  onChange?: () => void; // opens the choice of the account; for an admin only
}
