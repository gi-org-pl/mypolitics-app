import { useLingui } from "@lingui/react/macro";
import { useEffect, useState } from "react";
import {
  type MetaArgs,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

import { SignInFlow } from "@/components/account/SignInFlow/SignInFlow";
import { LOGIN_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import {
  readSignInCode,
  readSignInError,
  TERMS_REQUIRED_CODE,
} from "@/utils/auth/readSignInError";
import {
  forgetSignInReturn,
  peekSignInReturn,
} from "@/utils/auth/signInReturn";
import { useConfirmedSession } from "@/utils/auth/useConfirmedSession";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { toSafeNextPath } from "@/utils/url/toSafeNextPath";

// Its own title and description, and its address without the query: the
// page has nothing to offer to a search engine, so it is not indexed.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: LOGIN_HEAD, path: PATHS.signIn(), noIndex: true },
    matches,
  );

// The sign-in page at /sign-in, where the sign-in link of the header leads
// and where the API sends a Google sign-in that failed, with `#error=<code>`:
// the card then says why, and the code leaves the address at once. Signed
// in, the page sends the person to `next` - the one in its address, or the
// one a Google sign-in left in the tab - a path inside the app, or home; the
// visit to this page is replaced, so going back does not land on it again.
// It shows nothing until the session is known; one the app already held is
// asked for again first, so an ended session gets the card, not a way back.
export default function SignInPage() {
  const { t } = useLingui();
  const session = useConfirmedSession();
  const [searchParams] = useSearchParams();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [error] = useState(() => readSignInError(hash));
  const [isSetupAsked] = useState(
    () => readSignInCode(hash) === TERMS_REQUIRED_CODE,
  );
  const queryNext = searchParams.get("next");
  const next =
    queryNext === null
      ? (peekSignInReturn() ?? PATHS.home)
      : toSafeNextPath(queryNext);

  // The page a Google sign-in remembered is used once: here, when the
  // person is signed in, or never, when Google sent them back with an
  // error. A later sign-in by other means does not take them there.
  useEffect(() => {
    if (error || session.status === "signed-in") forgetSignInReturn();
  }, [error, session.status]);

  useEffect(() => {
    if (error)
      sendPosthogEvent("sign_in_failed", {
        method: "google",
        reason: error.kind,
      });
  }, [error]);

  useEffect(() => {
    if (hash) void navigate({ pathname, search }, { replace: true });
  }, [hash, pathname, search, navigate]);

  if (session.status === "signed-in") return <Navigate to={next} replace />;
  if (session.status === "unknown") return null;

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <SignInFlow
        heading={t`Zaloguj się`}
        description={t`Stwórz własny quiz na myPolitics!`}
        returnTo={next}
        error={error}
        isSetupAsked={isSetupAsked}
        headingLevel={1}
      />
    </div>
  );
}
