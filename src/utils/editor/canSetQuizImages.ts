import type { AuthSession } from "@/types/auth";

// Whether the signed-in account may give the quiz its logo and banner: the
// API takes their addresses from admins only. Nobody signed in, or a session
// still being read, may not.
export const canSetQuizImages = (session: AuthSession): boolean =>
  session.status === "signed-in" && session.account.roles.includes("ADMIN");
