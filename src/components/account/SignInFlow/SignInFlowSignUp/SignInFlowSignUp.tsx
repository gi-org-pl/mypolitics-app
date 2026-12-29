import { useLingui } from "@lingui/react/macro";
import { AuthEmailSentCard } from "@/components/account/AuthEmailSentCard/AuthEmailSentCard";
import { SignUpPanel } from "@/components/account/SignUpPanel/SignUpPanel";
import { TURNSTILE_SITE_KEY } from "@/constants/auth";
import { PATHS } from "@/constants/paths";
import { useResendNotice } from "@/utils/account/request/useResendNotice";
import type { SignInFlowSignUpProps } from "./SignInFlowSignUp.types";
import { useRegistration } from "./utils/useRegistration";

// The registration of the flow: the card with Google and the form, then
// "Sprawdź e-mail" once the API accepted it. Google is the flow's, as on the
// sign-in card.
export const SignInFlowSignUp = ({
  heading,
  description,
  signInHref,
  waitingFor,
  headingLevel,
  onProviderSelect,
}: SignInFlowSignUpProps) => {
  const { t } = useLingui();
  const registration = useRegistration();
  const { state } = registration;
  const notice = useResendNotice(
    state.step === "sent" ? state.resend : undefined,
    state.step === "sent" ? state.retryAfterSeconds : undefined,
  );

  if (state.step === "sent") {
    const { email } = state;

    return (
      <AuthEmailSentCard
        description={t`Wysłaliśmy link na ${email}. Kliknij go w ciągu 24 godzin, żeby potwierdzić swój adres e-mail.`}
        resendLabel={t`Wyślij link ponownie`}
        notice={notice}
        isResending={state.isResending}
        signInHref={signInHref}
        headingLevel={headingLevel}
        onResend={registration.resend}
      />
    );
  }

  return (
    <SignUpPanel
      heading={heading}
      description={description}
      view={{ ...state, waitingFor }}
      captchaSiteKey={TURNSTILE_SITE_KEY}
      termsHref={PATHS.terms}
      privacyHref={PATHS.privacy}
      signInHref={signInHref}
      headingLevel={headingLevel}
      onProviderSelect={onProviderSelect}
      onSubmit={registration.register}
      onCaptchaUnavailable={registration.markCaptchaUnavailable}
      onCaptchaReady={registration.markCaptchaReady}
    />
  );
};
