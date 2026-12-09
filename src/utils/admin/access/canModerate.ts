import type { Account } from "@/types/auth";

// Whether the roles open the moderation panel: an admin gets the whole
// panel, a reviewer the quiz review.
export const canModerate = (roles: Account["roles"]): boolean =>
  roles.includes("ADMIN") || roles.includes("REVIEWER");
