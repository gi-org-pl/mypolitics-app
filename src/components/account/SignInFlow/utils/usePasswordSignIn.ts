import { useEffect, useRef, useState } from "react";
import { MFA_CODE_ATTEMPTS } from "@/constants/auth";
import type { FailureReason } from "@/types/analytics";
import type {
  Account,
  MfaCode,
  MfaSignInOutcome,
  PasswordCredentials,
  PasswordSignInOutcome,
  SignInError,
} from "@/types/auth";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import type { PasswordSignInState } from "../SignInFlow.types";

const FORM: PasswordSignInState = {
  step: "form",
  isSubmitting: false,
  isResending: false,
  hasTried: false,
};

// What a sign-in with a password that did not sign the person in says on
// the card.
const toSignInError = (
  outcome: Exclude<
    PasswordSignInOutcome,
    { kind: "signed-in" } | { kind: "mfa-required" } | { kind: "invalid-email" }
  >,
  email: string,
): SignInError => {
  switch (outcome.kind) {
    case "email-not-verified":
      return { kind: "email-not-verified", email };
    case "rate-limited":
      return {
        kind: "rate-limited",
        retryAfterSeconds: outcome.retryAfterSeconds,
      };
    default:
      return { kind: outcome.kind };
  }
};

// The sign-in with an e-mail address and a password, and its code step for
// an account with two-step sign-in. A sign-in that works hands the account
// to the session (setSignedIn): the page or the dialog goes on from there;
// it is reported once (with analytics allowed, without who).
// One that does not says why on the card, or under the field for an address
// the API refused; an address not confirmed yet can ask for a new link from
// there. A code that came too late, or the last of the wrong ones, gives the
// card back with the reason.
export const usePasswordSignIn = () => {
  const { client, setSignedIn } = useAuthSession();
  const track = useTrackEvent();
  const [state, setState] = useState<PasswordSignInState>(FORM);
  // A request that ends after the card went away (the dialog closed, the
  // person followed a link) changes nothing: nobody is signed in behind
  // their back.
  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const finish = (account: Account) => {
    track("sign_in_complete", { method: account.signedInWith });
    setSignedIn(account);
  };

  const reportFailure = (reason: FailureReason) =>
    sendPosthogEvent("sign_in_failed", { method: "password", reason });

  const signIn = async (credentials: PasswordCredentials) => {
    if (state.step !== "form" || state.isSubmitting) return;
    setState({ ...FORM, isSubmitting: true, hasTried: true });

    const outcome: PasswordSignInOutcome = await settleRequest(() =>
      client.signInWithPassword(credentials),
    );
    if (!isMounted.current) return;

    if (outcome.kind === "signed-in") {
      finish(outcome.account);
    } else if (outcome.kind === "mfa-required") {
      setState({
        step: "mfa",
        challenge: outcome.challenge,
        method: "app",
        isSubmitting: false,
        wrongCodes: 0,
      });
    } else if (outcome.kind === "invalid-email") {
      reportFailure(outcome.kind);
      setState({ ...FORM, hasTried: true, emailIssue: "email-malformed" });
    } else {
      reportFailure(outcome.kind);
      setState({
        ...FORM,
        hasTried: true,
        error: toSignInError(outcome, credentials.email),
      });
    }
  };

  const resendLink = async () => {
    if (state.step !== "form" || state.isResending) return;
    if (state.error?.kind !== "email-not-verified") return;
    const { email } = state.error;
    setState({ ...state, isResending: true });

    const outcome = await settleRequest(() => client.resendVerification(email));
    if (!isMounted.current) return;

    if (outcome.kind === "accepted") {
      setState({ ...FORM, hasTried: true, sentTo: email });
    } else {
      setState({
        ...FORM,
        hasTried: true,
        error:
          outcome.kind === "rate-limited"
            ? {
                kind: "rate-limited",
                retryAfterSeconds: outcome.retryAfterSeconds,
              }
            : { kind: "failed" },
      });
    }
  };

  const submitCode = async (code: MfaCode) => {
    if (state.step !== "mfa" || state.isSubmitting) return;
    const waiting = { ...state, isSubmitting: true, error: undefined };
    setState(waiting);

    const outcome: MfaSignInOutcome = await settleRequest(() =>
      client.completeMfaSignIn(state.challenge, code),
    );
    if (!isMounted.current) return;

    if (outcome.kind === "signed-in") {
      finish(outcome.account);
      return;
    }

    reportFailure(outcome.kind);

    if (outcome.kind === "invalid-code") {
      const wrongCodes = state.wrongCodes + 1;
      setState({
        ...waiting,
        isSubmitting: false,
        wrongCodes,
        error: {
          kind: "invalid-code",
          attemptsLeft: Math.max(0, MFA_CODE_ATTEMPTS - wrongCodes),
        },
      });
    } else if (outcome.kind === "expired") {
      setState({ ...FORM, hasTried: true, error: { kind: "mfa-expired" } });
    } else {
      setState({ ...waiting, isSubmitting: false, error: outcome });
    }
  };

  const switchMethod = () => {
    if (state.step !== "mfa" || state.isSubmitting) return;
    setState({
      ...state,
      method: state.method === "app" ? "recovery" : "app",
      error: undefined,
    });
  };

  const backToForm = () => {
    if (state.step === "mfa" && !state.isSubmitting) setState(FORM);
  };

  return { state, signIn, resendLink, submitCode, switchMethod, backToForm };
};
