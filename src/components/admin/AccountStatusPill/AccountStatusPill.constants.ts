import type { AccountStatus } from "@/types/admin";

export const STATUS_BADGE_TYPES: Record<AccountStatus, "success" | "error"> = {
  ACTIVE: "success",
  SUSPENDED: "error",
};
