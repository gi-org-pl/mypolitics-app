import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

import { PATHS } from "@/constants/paths";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import {
  forgetSignInReturn,
  peekSignInReturn,
} from "@/utils/auth/signInReturn";
import { useAuthSession } from "@/utils/auth/useAuthSession";

// After a Google sign-in the API sends the person to the home page. When the
// tab remembers a page to go on to (signInReturn) and the session is signed
// in there, the sign-in is reported (with analytics allowed, without who)
// and the person goes on to that page, replacing the visit of home.
export const useSignInReturn = (): void => {
  const { session } = useAuthSession();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const track = useTrackEvent();
  const isSignedInAtHome =
    session.status === "signed-in" && pathname === PATHS.home;

  useEffect(() => {
    if (!isSignedInAtHome) return;

    const next = peekSignInReturn();

    if (next === undefined) return;

    forgetSignInReturn();
    track("sign_in_complete");

    if (next !== PATHS.home) void navigate(next, { replace: true });
  }, [isSignedInAtHome, navigate, track]);
};
