import { useLingui } from "@lingui/react/macro";
import { type MetaArgs, Navigate, useSearchParams } from "react-router";
import { SignInFlow } from "@/components/account/SignInFlow/SignInFlow";
import { SIGN_UP_HEAD } from "@/constants/page-heads";
import { PATHS } from "@/constants/paths";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { getPageMeta } from "@/utils/document/getPageMeta";
import { toSafeNextPath } from "@/utils/url/toSafeNextPath";

// Its own title and description, not indexed: the page has nothing to offer
// to a search engine.
export const meta = ({ matches }: MetaArgs) =>
  getPageMeta(
    { head: SIGN_UP_HEAD, path: PATHS.signUp(), noIndex: true },
    matches,
  );

// The registration page at /sign-up, where "Załóż konto" of the sign-in card
// leads. `next` - a path inside the app - is where a signed-in person goes
// and what the way back to the sign-in keeps. Signed in, the page sends the
// person there at once. It shows nothing until the session is known.
export default function SignUpPage() {
  const { t } = useLingui();
  const { session } = useAuthSession();
  const [searchParams] = useSearchParams();
  const queryNext = searchParams.get("next");
  const next = queryNext === null ? PATHS.home : toSafeNextPath(queryNext);

  if (session.status === "signed-in") return <Navigate to={next} replace />;
  if (session.status === "unknown") return null;

  return (
    <div className="mx-auto box-content max-w-120 px-4 pt-4 pb-8 md:pt-8 md:pb-24">
      <SignInFlow
        mode="sign-up"
        heading={t`Załóż konto`}
        description={t`Stwórz własny quiz na myPolitics!`}
        returnTo={next}
        headingLevel={1}
      />
    </div>
  );
}
