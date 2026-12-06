import { type MetaArgs, Navigate } from "react-router";

import { AccountPage } from "@/components/account/AccountPage/AccountPage";
import { ACCOUNT_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useOwnedQuizCount } from "@/utils/account/settings/useOwnedQuizCount";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";

// A person's account is nobody else's business: never indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: ACCOUNT_HEAD, path: PATHS.account, noIndex: true },
    matches,
  );

// The account at /account, for the signed-in person only. Nothing while the
// session is read; without one - also right after the person signed out,
// here or on every device - the sign-in page, which brings them back here.
// The count of the person's quizzes is asked for only in a build with the
// editor, which has their list.
export default function AccountRoute() {
  const { session } = useAuthSession();
  const hasEditor = isEditorEnabled();
  const quizCount = useOwnedQuizCount(
    hasEditor && session.status === "signed-in",
  );

  if (session.status === "unknown") return null;
  if (session.status === "signed-out")
    return <Navigate to={PATHS.signIn(PATHS.account)} replace />;

  return (
    <AccountPage
      account={session.account}
      quizzes={hasEditor ? { count: quizCount } : undefined}
    />
  );
}
