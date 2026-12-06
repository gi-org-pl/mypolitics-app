import { lazy, Suspense } from "react";
import { useLocation } from "react-router";
import { isAccountPath } from "@/utils/account/isAccountPath";
import { useAuthSession } from "@/utils/auth/useAuthSession";

// The dialog is downloaded only when it is needed, never with the first page
// (the budget of #295).
const TermsUpdateDialog = lazy(() =>
  import("@/components/account/TermsUpdateDialog/TermsUpdateDialog").then(
    ({ TermsUpdateDialog: dialog }) => ({ default: dialog }),
  ),
);

// Asks a signed-in person to accept the changed terms (V35) on the pages
// that need an account - the editor and the account pages - and nowhere
// else: taking a quiz or reading a result is never blocked by it.
export const TermsUpdateGate = () => {
  const { session } = useAuthSession();
  const { pathname } = useLocation();
  const isAsked =
    session.status === "signed-in" &&
    !session.account.termsUpToDate &&
    isAccountPath(pathname);

  if (!isAsked) return null;

  return (
    <Suspense fallback={null}>
      <TermsUpdateDialog />
    </Suspense>
  );
};
