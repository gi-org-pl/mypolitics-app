import { useState } from "react";
import { settleRequest } from "@/utils/account/request/settleRequest";
import { useTrackEvent } from "@/utils/analytics/useTrackEvent";
import { useAuthSession } from "@/utils/auth/useAuthSession";
import type { EmailVerificationState } from "../EmailVerificationFlow.types";

// The confirmation of an address with the link of the e-mail. The API asks
// for the password again - it replaces the one given at the registration,
// so the account gets the password of whoever holds the link - and does not
// sign the person in. A link that no longer works (24 hours, used, or the
// account removed after 7 days) asks for the address and sends a new one;
// the API accepts any address, so nobody learns whether it has an account.
// A confirmed address is reported (with analytics allowed, without who).
export const useEmailVerification = (token: string | undefined) => {
  const { client } = useAuthSession();
  const track = useTrackEvent();
  const [state, setState] = useState<EmailVerificationState>(
    token
      ? { step: "password", isSubmitting: false }
      : { step: "expired", isSubmitting: false },
  );

  const confirm = async (password: string) => {
    if (!token || state.step !== "password" || state.isSubmitting) return;
    setState({ step: "password", isSubmitting: true });

    const outcome = await settleRequest(() =>
      client.verifyEmail({ token, password }),
    );

    if (outcome.kind === "done") {
      track("email_verified");
      setState({ step: "done" });
    } else if (outcome.kind === "invalid-token") {
      setState({ step: "expired", isSubmitting: false });
    } else {
      setState({ step: "password", isSubmitting: false, failure: outcome });
    }
  };

  const requestLink = async (email: string) => {
    if (state.step !== "expired" || state.isSubmitting) return;
    setState({ step: "expired", isSubmitting: true });

    const outcome = await settleRequest(() => client.resendVerification(email));

    if (outcome.kind === "accepted") {
      setState({ step: "sent", email, isResending: false });
    } else {
      setState({
        step: "expired",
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

  return { state, confirm, requestLink, resend };
};
