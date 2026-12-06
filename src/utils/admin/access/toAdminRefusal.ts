import type { AdminRefusal } from "@/types/admin";

const REFUSALS: readonly string[] = [
  "signed-out",
  "forbidden",
  "google-required",
] satisfies AdminRefusal[];

// The refusal an answer of the API is, if it is one that closes the panel:
// the session ended, the admin role was taken away, Google is needed.
export const toAdminRefusal = (kind: string): AdminRefusal | undefined =>
  REFUSALS.includes(kind) ? (kind as AdminRefusal) : undefined;
