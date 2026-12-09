import { useMemo } from "react";
import { type MetaArgs, Outlet, useLocation, useNavigate } from "react-router";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate/AdminAccessGate";
import { AdminShell } from "@/components/admin/AdminShell/AdminShell";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { useAdminAccess } from "@/utils/admin/access/useAdminAccess";
import { useAdminGoogleSignIn } from "@/utils/admin/access/useAdminGoogleSignIn";
import { toAdminTab } from "@/utils/admin/toAdminTab";
import { getPageMeta } from "@/utils/document/getPageMeta";

// The panel is for its admins only: never indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: ADMIN_HEAD, path: PATHS.admin, noIndex: true }, matches);

// The moderation panel at /admin: the session is read from the API first,
// and only an admin signed in with Google gets the panel - its tabs and the
// part of the address. Anyone else is sent to sign in, refused, or asked for
// Google, which brings them back to the same page of the panel.
// The part reports the answers of its requests, so a refusal later in the
// visit leads to the same place, and learns who the admin is, so it can
// hold back steps on their own account.
export default function AdminLayout() {
  const { access, retry, refuse } = useAdminAccess();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const google = useAdminGoogleSignIn();
  const account = access.status === "granted" ? access.account : undefined;
  const context = useMemo<AdminOutletContext>(
    () => ({ onRefusal: refuse, account }),
    [refuse, account],
  );

  return (
    <div className="mx-auto box-content max-w-300 px-4 pt-4 pb-8 md:pt-8 md:pb-16">
      <AdminAccessGate
        access={access}
        signInPath={PATHS.signIn(`${pathname}${search}`)}
        isGoogleWaiting={google.isWaiting}
        onGoogleSignIn={() => google.start(`${pathname}${search}`)}
        onRetry={retry}
      >
        <AdminShell
          tab={toAdminTab(pathname)}
          onTabChange={(tab) =>
            navigate(
              tab === "accounts" ? PATHS.adminAccounts : PATHS.adminQuizzes(),
            )
          }
        >
          <Outlet context={context} />
        </AdminShell>
      </AdminAccessGate>
    </div>
  );
}
