import { useLingui } from "@lingui/react/macro";
import { useState } from "react";
import type { SignUpValues } from "@/components/account/SignUpForm/SignUpForm.types";
import { ACCOUNT_TERMS_VERSION } from "@/constants/auth";
import type { RegisterOutcome, SignUpError } from "@/types/auth";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { toAccountLanguage } from "@/utils/auth/toAccountLanguage";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import type { RegistrationState } from "../SignInFlowSignUp.types";
import { toApiIssues } from "./toApiIssues";

const toSignUpError = (outcome: RegisterOutcome): SignUpError => {
  switch (outcome.kind) {
    case "captcha-failed":
    case "captcha-unavailable":
    case "terms-outdated":
      return { kind: outcome.kind };
    case "rate-limited":
      return {
        kind: "rate-limited",
        retryAfterSeconds: outcome.retryAfterSeconds,
      };
    default:
      return { kind: "failed" };
  }
};

// The registration with an e-mail address. The API accepts every address it
// can take - one that has an account too, so nobody learns which addresses
// have one - and the card then says where the link went. Anything else
// stays on the form with the reason, and the captcha is reset, as its token
// is good for one request only. An accepted form is reported (with analytics
// allowed, without who).
export const useRegistration = () => {
  const { client } = useAuthSession();
  const { i18n } = useLingui();
  const track = useTrackEvent();
  const [state, setState] = useState<RegistrationState>({
    step: "form",
    isSubmitting: false,
    captchaResetKey: 0,
  });

  const register = async (values: SignUpValues) => {
    if (state.step !== "form" || state.isSubmitting) return;
    const { captchaResetKey } = state;
    setState({ step: "form", isSubmitting: true, captchaResetKey });

    const outcome: RegisterOutcome = await settleRequest(() =>
      client.register({
        ...values,
        language: toAccountLanguage(i18n.locale),
        termsVersion: ACCOUNT_TERMS_VERSION,
        isAtLeast16: true,
      }),
    );

    if (outcome.kind === "accepted") {
      track("sign_up_submitted");
      setState({ step: "sent", email: values.email, isResending: false });
      return;
    }

    sendPosthogEvent("sign_up_failed", { reason: outcome.kind });

    const apiIssues =
      outcome.kind === "invalid"
        ? toApiIssues(outcome.fields, values)
        : undefined;
    setState({
      step: "form",
      isSubmitting: false,
      captchaResetKey: captchaResetKey + 1,
      ...(apiIssues ? { apiIssues } : { error: toSignUpError(outcome) }),
    });
  };

  const resend = async () => {
    if (state.step !== "sent" || state.isResending) return;
    setState({ ...state, isResending: true });

    const outcome = await settleRequest(() =>
      client.resendVerification(state.email),
    );

    setState({
      step: "sent",
      email: state.email,
      isResending: false,
      resend:
        outcome.kind === "accepted"
          ? "sent"
          : outcome.kind === "rate-limited"
            ? "rate-limited"
            : "failed",
      retryAfterSeconds:
        outcome.kind === "rate-limited" ? outcome.retryAfterSeconds : undefined,
    });
  };

  // The captcha could not be loaded or failed: the form cannot be sent.
  const markCaptchaUnavailable = () => {
    setState((current) =>
      current.step === "form"
        ? {
            ...current,
            error: { kind: "captcha-unavailable" },
            isWidgetError: true,
          }
        : current,
    );
  };

  // The widget gave a token, so its own error is over. What the API answered
  // stays: the widget gives a new token after every refused registration.
  const markCaptchaReady = () => {
    setState((current) =>
      current.step === "form" && current.isWidgetError
        ? { ...current, error: undefined, isWidgetError: false }
        : current,
    );
  };

  return {
    state,
    register,
    resend,
    markCaptchaUnavailable,
    markCaptchaReady,
  };
};
