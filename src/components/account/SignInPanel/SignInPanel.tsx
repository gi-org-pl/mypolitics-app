import { useLingui } from "@lingui/react/macro";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthDivider } from "@/components/account/AuthDivider/AuthDivider";
import { AuthLegalLinks } from "@/components/account/AuthLegalLinks/AuthLegalLinks";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { AuthSwitchLink } from "@/components/account/AuthSwitchLink/AuthSwitchLink";
import { PasswordSignInForm } from "@/components/account/PasswordSignInForm/PasswordSignInForm";
import { AUTH_PROVIDERS } from "@/constants/auth";
import type { SignInPanelProps } from "./SignInPanel.types";
import { SignInPanelError } from "./SignInPanelError/SignInPanelError";
import { SignInProviderButton } from "./SignInProviderButton/SignInProviderButton";

// The sign-in card: Google, "lub", the e-mail address and the password, the
// way to the registration, the terms and the privacy policy - and the states
// of a sign-in: waiting for Google, sending the password, an error, a new
// confirmation link sent. It only draws: what it shows comes in through
// `view`, and a press goes out through a callback.
export const SignInPanel = ({
  heading,
  description,
  view,
  termsHref,
  privacyHref,
  signUpHref,
  passwordResetHref,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  onProviderSelect,
  onPasswordSubmit,
  onResend,
  onLeave,
}: SignInPanelProps) => {
  const { t, i18n } = useLingui();
  const cardProps = {
    headingLevel,
    headingId,
    descriptionId,
    onClose,
    layout: cardLayout,
  };
  const { waitingFor, isSigningIn = false, error, sentTo } = view;

  return (
    <AuthCard {...cardProps} heading={heading} description={description}>
      {error && (
        <SignInPanelError
          error={error}
          isResending={view.isResending}
          onResend={onResend}
        />
      )}
      {sentTo && (
        <AuthNotice
          tone="done"
          title={t`Wysłaliśmy nowy link`}
          text={t`Sprawdź skrzynkę ${sentTo}, również w spamie. Link będzie aktywny 24 godziny.`}
        />
      )}
      <div className="flex flex-col gap-3">
        {AUTH_PROVIDERS.map((provider) => {
          const isWaiting = waitingFor === provider.id;
          const inflectedName = i18n._(provider.inflectedName);

          return (
            <SignInProviderButton
              key={provider.id}
              mark={provider.mark}
              label={
                isWaiting
                  ? t`Czekamy na ${inflectedName}…`
                  : i18n._(provider.continueLabel)
              }
              isWaiting={isWaiting}
              isDisabled={
                isSigningIn || (waitingFor !== undefined && !isWaiting)
              }
              onSelect={() => onProviderSelect(provider.id)}
            />
          );
        })}
      </div>
      <AuthDivider />
      <PasswordSignInForm
        isSubmitting={isSigningIn}
        isDisabled={waitingFor !== undefined}
        passwordResetHref={passwordResetHref}
        onSubmit={onPasswordSubmit}
        onLeave={onLeave}
      />
      <AuthSwitchLink
        question={t`Nie masz konta?`}
        label={t`Załóż konto`}
        to={signUpHref}
        onFollow={onLeave}
      />
      <AuthLegalLinks termsHref={termsHref} privacyHref={privacyHref} />
    </AuthCard>
  );
};
