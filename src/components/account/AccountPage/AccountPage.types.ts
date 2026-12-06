import type { Account } from "@/types/auth";

export interface AccountPageProps {
  account: Account; // the signed-in account
  // The row of the person's quizzes, with their count when it is known; no
  // row in a build without the editor, where the list does not exist.
  quizzes?: { count?: number };
}
