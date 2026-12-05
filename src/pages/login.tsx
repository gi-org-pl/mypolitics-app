import { useLingui } from "@lingui/react/macro";
import {
  type MetaArgs,
  Navigate,
  useLocation,
  useSearchParams,
} from "react-router";

import { SignInFlow } from "@/components/account/SignInFlow/SignInFlow";
import { LOGIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { toSafeNextPath } from "@/utils/url/toSafeNextPath";

// Its own title and description, and its address without the query: the
// page has nothing to offer to a search engine, so it is not indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: LOGIN_HEAD, path: PATHS.signIn(), noIndex: true },
    matches,
  );

// The sign-in page at /login, where "Zaloguj się" in the header leads and a
// provider that needed the whole page comes back to. Once the person is in -
// on arrival, after a provider, or after the last step - the page sends them
// to `next`, a path inside the app, or home; the visit to this page is
// replaced, so going back does not land on it again.
//
// It shows nothing until the session is known, and resumes a sign-in that
// left the page: until the flow knows how it ended, the flow shows nothing.
// With analytics allowed, a finished sign-in is reported, without who.
export default function SignInPage() {
  const { t } = useLingui();
  const { session } = useAuthSession();
  const { pathname, search } = useLocation();
  const [searchParams] = useSearchParams();
  const next = toSafeNextPath(searchParams.get("next"));
  const track = useTrackEvent();

  if (session.status === "signed-in") return <Navigate to={next} replace />;
  if (session.status === "unknown") return null;

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <SignInFlow
        heading={t`Zaloguj się lub załóż konto`}
        description={t`Pierwsze logowanie zakłada konto, w którym tworzysz quizy. Quizy rozwiążesz bez logowania.`}
        headingLevel={1}
        returnTo={`${pathname}${search}`}
        resume
        onSignedIn={() => track("sign_in_complete")}
      />
    </div>
  );
}
