import { useLingui } from "@lingui/react/macro";
import { useEffect, useRef, useState } from "react";

import type { IdentityProvider } from "@/types/auth";
import { rememberSignInReturn } from "@/utils/auth/signInReturn";
import { toAccountLanguage } from "@/utils/auth/toAccountLanguage";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { goToUrl } from "@/utils/url/goToUrl";

import type { SignInFlowActions, SignInFlowState } from "../SignInFlow.types";

// How long the card waits for the browser to leave for the provider. A leave
// that never happens - stopped by the person, or refused by the browser -
// gives the card back after it, so a press works again and the dialog can be
// closed.
export const LEAVE_TIMEOUT_MS = 10_000;

interface SignInFlowOptions {
  returnTo: string;
  onBusyChange?: (isBusy: boolean) => void;
}

// The sign-in with a provider: the page leaves for the API's address, which
// leads to the provider and back to the site; the tab remembers where to go
// on from there. The card shows the provider as waiting until the browser
// has gone, and a second press does nothing.
export const useSignInFlow = ({
  returnTo,
  onBusyChange,
}: SignInFlowOptions): { state: SignInFlowState } & SignInFlowActions => {
  const { client } = useAuthSession();
  const { i18n } = useLingui();
  const [state, setState] = useState<SignInFlowState>({});
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  // A browser that kept the page in its cache shows it again as it was left
  // when the person comes back from the provider with the back button: the
  // card is ready for a new press, not waiting.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      clearTimeout(leaveTimer.current);
      setState({});
      onBusyChange?.(false);
    };

    window.addEventListener("pageshow", onPageShow);

    return () => window.removeEventListener("pageshow", onPageShow);
  }, [onBusyChange]);

  const chooseProvider = (provider: IdentityProvider) => {
    if (state.waitingFor) return;

    setState({ waitingFor: provider });
    onBusyChange?.(true);
    rememberSignInReturn(returnTo);
    goToUrl(
      client.getGoogleSignInUrl({ language: toAccountLanguage(i18n.locale) }),
    );
    leaveTimer.current = setTimeout(() => {
      setState({});
      onBusyChange?.(false);
    }, LEAVE_TIMEOUT_MS);
  };

  return { state, chooseProvider };
};
