import type { AuthSession } from "@/types/auth";
import { hasAdminSession } from "@/utils/auth/hasAdminSession";

// Whether the signed-in account may give the quiz its logo and banner: the
// API takes their addresses from an admin session only. Nobody signed in, or a session
// still being read, may not.
export const canSetQuizImages = (session: AuthSession): boolean =>
  session.status === "signed-in" && hasAdminSession(session.account);
