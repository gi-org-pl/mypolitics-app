import { useLingui } from "@lingui/react/macro";

import { AUTH_PROVIDERS } from "@/constants/auth";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";

import { AuthCard } from "../AuthCard/AuthCard";
import type { SignInPanelProps } from "./SignInPanel.types";
import { SignInPanelError } from "./SignInPanelError/SignInPanelError";
import { SignInProviderButton } from "./SignInProviderButton/SignInProviderButton";

// The sign-in card: one button per provider, the terms and the privacy
// policy, and the states of a sign-in - waiting for a provider, or an error.
// It only draws: what it shows comes in through `view`, and a press goes out
// through a callback.
export const SignInPanel = ({
  heading,
  description,
  view,
  termsHref,
  privacyHref,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  onProviderSelect,
}: SignInPanelProps) => {
  const { t, i18n } = useLingui();
  const cardProps = {
    headingLevel,
    headingId,
    descriptionId,
    onClose,
    layout: cardLayout,
  };

  const { waitingFor, error } = view;

  return (
    <AuthCard {...cardProps} heading={heading} description={description}>
      {error && <SignInPanelError error={error} />}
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
              isDisabled={waitingFor !== undefined && !isWaiting}
              onSelect={() => onProviderSelect(provider.id)}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 text-sm leading-4">
        <a
          href={termsHref}
          target="_blank"
          rel="noopener noreferrer"
          className={TEXT_LINK_CLASS_NAME}
        >
          {t`Regulamin`}
        </a>
        <span aria-hidden className="h-3 w-px bg-gi-primary/25" />
        <a
          href={privacyHref}
          target="_blank"
          rel="noopener noreferrer"
          className={TEXT_LINK_CLASS_NAME}
        >
          {t`Polityka prywatności`}
        </a>
      </div>
    </AuthCard>
  );
};
