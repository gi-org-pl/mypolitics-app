import { useLingui } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { toAdminGoogleSignInUrl } from "@/utils/admin/access/toAdminGoogleSignInUrl";
import {
  forgetSignInReturn,
  rememberSignInReturn,
} from "@/utils/auth/signInReturn";
import { goToUrl } from "@/utils/url/goToUrl";

// The Google sign-in of an admin signed in with a password. The API sends
// everyone home after Google, so the tab remembers the page of the panel to
// go on to (signInReturn) and the app takes the admin back there. The button
// waits until the browser has gone; coming back with the back button from
// a page the browser kept shows it ready again and forgets the return.
export const useAdminGoogleSignIn = (): {
  isWaiting: boolean;
  start: (returnTo: string) => void;
} => {
  const { i18n } = useLingui();
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      forgetSignInReturn();
      setIsWaiting(false);
    };

    window.addEventListener("pageshow", onPageShow);

    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const start = (returnTo: string) => {
    if (isWaiting) return;

    setIsWaiting(true);
    rememberSignInReturn(returnTo);
    goToUrl(toAdminGoogleSignInUrl(i18n.locale));
  };

  return { isWaiting, start };
};
