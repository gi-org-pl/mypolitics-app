import { useLingui } from "@lingui/react/macro";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthDivider } from "@/components/account/AuthDivider/AuthDivider";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { AuthProviderButtons } from "@/components/account/AuthProviderButtons/AuthProviderButtons";
import { AuthSwitchLink } from "@/components/account/AuthSwitchLink/AuthSwitchLink";
import { SignUpForm } from "@/components/account/SignUpForm/SignUpForm";
import type { SignUpPanelProps } from "./SignUpPanel.types";
import { useSignUpErrorText } from "./utils/useSignUpErrorText";

// The registration card: Google, "lub", the registration form, and "Masz
// już konto?" with the way to the sign-in. Why the last registration was not
// accepted stands above it. It only draws: the state comes in through
// `view`, a press goes out through a callback.
export const SignUpPanel = ({
  heading,
  description,
  view,
  captchaSiteKey,
  termsHref,
  privacyHref,
  signInHref,
  headingLevel,
  onProviderSelect,
  onSubmit,
  onCaptchaUnavailable,
  onCaptchaReady,
}: SignUpPanelProps) => {
  const { t } = useLingui();
  const [errorTitle, errorText] = useSignUpErrorText(
    view.error ?? { kind: "failed" },
  );

  return (
    <AuthCard
      heading={heading}
      description={description}
      headingLevel={headingLevel}
    >
      {view.error && <AuthNotice title={errorTitle} text={errorText} />}
      <AuthProviderButtons
        waitingFor={view.waitingFor}
        isDisabled={view.isSubmitting}
        onSelect={onProviderSelect}
      />
      <AuthDivider />
      <SignUpForm
        isSubmitting={view.isSubmitting}
        isDisabled={view.waitingFor !== undefined}
        captchaSiteKey={captchaSiteKey}
        captchaResetKey={view.captchaResetKey}
        apiIssues={view.apiIssues}
        termsHref={termsHref}
        privacyHref={privacyHref}
        onSubmit={onSubmit}
        onCaptchaUnavailable={onCaptchaUnavailable}
        onCaptchaReady={onCaptchaReady}
      />
      <AuthSwitchLink
        question={t`Masz już konto?`}
        label={t`Zaloguj się`}
        to={signInHref}
      />
    </AuthCard>
  );
};
