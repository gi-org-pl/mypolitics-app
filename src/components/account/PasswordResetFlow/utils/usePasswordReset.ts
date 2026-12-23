import { useState } from "react";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import type { PasswordResetState } from "../PasswordResetFlow.types";

// A new password with the link of the e-mail. Asking for the link is
// accepted for any address - the API sends nothing to an unknown, suspended
// or Google-only one - so the page says only that a message went out. With
// the token, the new password (12-128) is set; it also confirms an address
// not confirmed yet, and does not sign the person in: it ends every session
// of the account, so the app reads its own again. A link that no longer
// works (one hour) asks for the address again. A new password that was set
// is reported (with analytics allowed, without who).
export const usePasswordReset = (token: string | undefined) => {
  const { client, refresh } = useAuthSession();
  const track = useTrackEvent();
  const [state, setState] = useState<PasswordResetState>(
    token
      ? { step: "password", isSubmitting: false }
      : { step: "request", isExpired: false, isSubmitting: false },
  );

  const requestLink = async (email: string) => {
    if (state.step !== "request" || state.isSubmitting) return;
    const { isExpired } = state;
    setState({ step: "request", isExpired, isSubmitting: true });

    const outcome = await settleRequest(() =>
      client.requestPasswordReset(email),
    );

    if (outcome.kind === "accepted") {
      setState({ step: "sent", email, isResending: false });
    } else {
      setState({
        step: "request",
        isExpired,
        isSubmitting: false,
        failure: outcome.kind === "invalid-email" ? undefined : outcome,
        emailIssue:
          outcome.kind === "invalid-email" ? "email-malformed" : undefined,
      });
    }
  };

  const resend = async () => {
    if (state.step !== "sent" || state.isResending) return;
    setState({ ...state, isResending: true });

    const outcome = await settleRequest(() =>
      client.requestPasswordReset(state.email),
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

  const setPassword = async (password: string) => {
    if (!token || state.step !== "password" || state.isSubmitting) return;
    setState({ step: "password", isSubmitting: true });

    const outcome = await settleRequest(() =>
      client.confirmPasswordReset({ token, password }),
    );

    if (outcome.kind === "done") {
      track("password_reset_completed");
      void refresh();
      setState({ step: "done" });
    } else if (outcome.kind === "invalid-token") {
      setState({ step: "request", isExpired: true, isSubmitting: false });
    } else {
      setState({ step: "password", isSubmitting: false, failure: outcome });
    }
  };

  return { state, requestLink, resend, setPassword };
};
