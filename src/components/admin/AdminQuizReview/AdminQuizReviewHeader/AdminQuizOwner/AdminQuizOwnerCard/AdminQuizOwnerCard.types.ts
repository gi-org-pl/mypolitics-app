import type { AdminQuizOwnerState } from "@/types/admin";

export interface AdminQuizOwnerCardProps {
  owner: Exclude<AdminQuizOwnerState, { kind: "unknown" }>;
  isLinked?: boolean; // the viewer may open the page of the account
}
