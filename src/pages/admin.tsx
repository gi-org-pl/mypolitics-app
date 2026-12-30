import { useMemo } from "react";
import {
  type MetaArgs,
  Navigate,
  Outlet,
  useLocation,
  useMatch,
  useNavigate,
} from "react-router";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate/AdminAccessGate";
import { AdminShell } from "@/components/admin/AdminShell/AdminShell";
import { ADMIN_PANEL_TABS } from "@/constants/admin";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { canManageAccounts } from "@/utils/admin/access/canManageAccounts";
import { useAdminAccess } from "@/utils/admin/access/useAdminAccess";
import { useAdminGoogleSignIn } from "@/utils/admin/access/useAdminGoogleSignIn";
import { toAdminTab } from "@/utils/admin/toAdminTab";
import { getPageMeta } from "@/utils/document/getPageMeta";

// The content of a quiz, in the editor's view.
const QUIZ_CONTENT_PATTERN = "/admin/quizzes/:surveyId/editor";

// The panel is for its moderators only: never indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: ADMIN_HEAD, path: PATHS.admin, noIndex: true }, matches);

// The moderation panel at /admin: the session is read from the API first,
// and only an admin or a reviewer signed in with Google gets the panel. An
// admin gets every part, a reviewer who is not an admin the quizzes only -
// an address of the accounts leads them to the quizzes. Anyone else is sent
// to sign in, refused, or asked for Google, which brings them back to the
// same page of the panel. The part reports the answers of its requests, so
// a refusal later in the visit leads to the same place, and learns who the
// moderator is, so it can hold back steps on an admin's own account and
// those that need the ADMIN role. The content of a quiz has the whole page,
// as the editor does: its view brings its own heading and the way back.
export default function AdminLayout() {
  const { access, retry, refuse } = useAdminAccess();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const google = useAdminGoogleSignIn();
  const account = access.status === "granted" ? access.account : undefined;
  const isAdmin = canManageAccounts(account);
  const tab = toAdminTab(pathname);
  const isQuizContent = useMatch(QUIZ_CONTENT_PATTERN) !== null;
  const context = useMemo<AdminOutletContext>(
    () => ({ onRefusal: refuse, account }),
    [refuse, account],
  );

  return (
    <div
      className={`mx-auto box-content max-w-300 md:px-4 md:pt-8 md:pb-16 ${isQuizContent && account ? "" : "px-4 pt-4 pb-8"}`}
    >
      <AdminAccessGate
        access={access}
        signInPath={PATHS.signIn(`${pathname}${search}`)}
        isGoogleWaiting={google.isWaiting}
        onGoogleSignIn={() => google.start(`${pathname}${search}`)}
        onRetry={retry}
      >
        {tab === "accounts" && !isAdmin ? (
          <Navigate to={PATHS.adminQuizzes()} replace />
        ) : isQuizContent ? (
          <Outlet context={context} />
        ) : (
          <AdminShell
            tab={tab}
            tabs={ADMIN_PANEL_TABS[isAdmin ? "admin" : "reviewer"]}
            onTabChange={(next) =>
              navigate(
                next === "accounts"
                  ? PATHS.adminAccounts
                  : PATHS.adminQuizzes(),
              )
            }
          >
            <Outlet context={context} />
          </AdminShell>
        )}
      </AdminAccessGate>
    </div>
  );
}
