import { useLingui } from "@lingui/react/macro";
import { useEffect, useRef, useState } from "react";

import { ACCOUNT_TERMS_VERSION } from "@/constants/auth";
import type { AccountSetup, IdentityProvider } from "@/types/auth";
import {
  forgetSignInReturn,
  rememberSignInReturn,
} from "@/utils/auth/signInReturn";
import { toAccountLanguage } from "@/utils/auth/toAccountLanguage";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import { goToUrl } from "@/utils/url/goToUrl";

import type { SignInFlowActions, SignInFlowState } from "../SignInFlow.types";

// How long the card or the step waits for the browser to leave for the
// provider. A leave that never happens - stopped by the person, or refused
// by the browser - gives them back after it, so a press works again and the
// dialog can be closed.
export const LEAVE_TIMEOUT_MS = 10_000;

interface SignInFlowOptions {
  returnTo: string;
  // The API sent the person back asking for the declarations of a new
  // account: the flow opens on the step.
  isSetupAsked?: boolean;
  onBusyChange?: (isBusy: boolean) => void;
}

const CHOOSE: SignInFlowState = { step: "choose" };
const SETUP: SignInFlowState = { step: "setup", isWaiting: false };

// The sign-in with a provider: the page leaves for the API's address, which
// leads to the provider and back to the site; the tab remembers where to go
// on from there. A first sign-in comes back asking for the declarations of a
// new account: the step collects them and the sign-in starts again with
// them. The card or the step waits until the browser has gone, and a second
// press does nothing.
export const useSignInFlow = ({
  returnTo,
  isSetupAsked = false,
  onBusyChange,
}: SignInFlowOptions): { state: SignInFlowState } & SignInFlowActions => {
  const { client } = useAuthSession();
  const { i18n } = useLingui();
  const [state, setState] = useState<SignInFlowState>(
    isSetupAsked ? SETUP : CHOOSE,
  );
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  // A browser that kept the page in its cache shows it again as it was left
  // when the person comes back from the provider with the back button: the
  // card or the step is ready for a new press, not waiting.
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      clearTimeout(leaveTimer.current);
      // The person came back without signing in: the page to go on to is
      // forgotten, so a later sign-in does not take them there.
      forgetSignInReturn();
      setState((current) => (current.step === "setup" ? SETUP : CHOOSE));
      onBusyChange?.(false);
    };

    window.addEventListener("pageshow", onPageShow);

    return () => window.removeEventListener("pageshow", onPageShow);
  }, [onBusyChange]);

  const leaveFor = (url: string) => {
    onBusyChange?.(true);
    rememberSignInReturn(returnTo);
    goToUrl(url);
    leaveTimer.current = setTimeout(() => {
      setState((current) => (current.step === "setup" ? SETUP : CHOOSE));
      onBusyChange?.(false);
    }, LEAVE_TIMEOUT_MS);
  };

  const language = toAccountLanguage(i18n.locale);

  const chooseProvider = (provider: IdentityProvider) => {
    if (state.step !== "choose" || state.waitingFor) return;

    setState({ step: "choose", waitingFor: provider });
    leaveFor(client.getGoogleSignInUrl({ language }));
  };

  // The declarations are part of the setup's type; the address carries them
  // as the API asks: the current terms version and the age.
  const completeSetup = (_setup: AccountSetup) => {
    if (state.step !== "setup" || state.isWaiting) return;

    setState({ step: "setup", isWaiting: true });
    leaveFor(
      client.getGoogleSignInUrl({
        language,
        termsVersion: ACCOUNT_TERMS_VERSION,
        isAtLeast16: true,
      }),
    );
  };

  const cancelSetup = () => {
    if (state.step === "setup" && !state.isWaiting) setState(CHOOSE);
  };

  return { state, chooseProvider, completeSetup, cancelSetup };
};
