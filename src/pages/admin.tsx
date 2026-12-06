import { useLingui } from "@lingui/react/macro";
import { useMemo, useState } from "react";
import { type MetaArgs, Outlet, useLocation, useNavigate } from "react-router";

import { AdminAccessGate } from "@/components/admin/AdminAccessGate/AdminAccessGate";
import { AdminShell } from "@/components/admin/AdminShell/AdminShell";
import { ADMIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import type { AdminOutletContext } from "@/types/admin";
import { toAdminGoogleSignInUrl } from "@/utils/admin/access/toAdminGoogleSignInUrl";
import { useAdminAccess } from "@/utils/admin/access/useAdminAccess";
import { toAdminTab } from "@/utils/admin/toAdminTab";
import { getPageMeta } from "@/utils/document/getPageMeta";

// The panel is for its admins only: never indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta({ head: ADMIN_HEAD, path: PATHS.admin, noIndex: true }, matches);

// The moderation panel at /admin: the session is read from the API first,
// and only an admin signed in with Google gets the panel - its tabs and the
// part of the address. Anyone else is sent to sign in, refused, or asked for
// Google (which brings them back home: the API has no return address yet).
// The part reports the answers of its requests, so a refusal later in the
// visit leads to the same place, and learns who the admin is, so it can
// hold back steps on their own account.
export default function AdminLayout() {
  const { access, retry, refuse } = useAdminAccess();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { i18n } = useLingui();
  const [isGoogleWaiting, setIsGoogleWaiting] = useState(false);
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
        isGoogleWaiting={isGoogleWaiting}
        onGoogleSignIn={() => {
          setIsGoogleWaiting(true);
          window.location.assign(toAdminGoogleSignInUrl(i18n.locale));
        }}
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
