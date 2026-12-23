import { useLingui } from "@lingui/react/macro";
import { useEffect, useRef, useState } from "react";
import { GOOGLE_LEAVE_TIMEOUT_MS } from "@/constants/auth";
import type { IdentityProvider } from "@/types/auth";
import { goToUrl } from "@/utils/url/goToUrl";
import { forgetSignInReturn, rememberSignInReturn } from "./signInReturn";
import { toAccountLanguage } from "./toAccountLanguage";
import { useAuthSession } from "./useAuthSession";

// A Google button outside the sign-in card (the pages of the e-mail links):
// the page leaves for the API's Google address and the tab remembers where
// to go on from there. The button waits until the browser has gone; a leave
// that never happens gives it back after a while, and coming back without a
// sign-in at once, with the page to go on to forgotten.
export const useGoogleSignInLeave = (returnTo: string) => {
  const { client } = useAuthSession();
  const { i18n } = useLingui();
  const [waitingFor, setWaitingFor] = useState<IdentityProvider>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      clearTimeout(timer.current);
      forgetSignInReturn();
      setWaitingFor(undefined);
    };

    window.addEventListener("pageshow", onPageShow);

    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const leave = (provider: IdentityProvider) => {
    if (waitingFor) return;
    setWaitingFor(provider);
    rememberSignInReturn(returnTo);
    goToUrl(
      client.getGoogleSignInUrl({ language: toAccountLanguage(i18n.locale) }),
    );
    timer.current = setTimeout(
      () => setWaitingFor(undefined),
      GOOGLE_LEAVE_TIMEOUT_MS,
    );
  };

  return { waitingFor, leave };
};
