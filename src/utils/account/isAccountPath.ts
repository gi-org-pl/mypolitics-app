import { PATHS } from "@/constants/paths";

// Whether a page needs an account: the editor and the account pages. A page
// of a quiz, a questionnaire or a result never does.
export const isAccountPath = (pathname: string): boolean =>
  [PATHS.editor, PATHS.account].some(
    (root) => pathname === root || pathname.startsWith(`${root}/`),
  ) && !pathname.startsWith(`${PATHS.verifyEmail}`);
