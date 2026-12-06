import { useLingui } from "@lingui/react/macro";
import { SignInProviderButton } from "@/components/account/SignInProviderButton/SignInProviderButton";
import { AUTH_PROVIDERS } from "@/constants/auth";
import type { AuthProviderButtonsProps } from "./AuthProviderButtons.types";

// One button per provider, as the sign-in and the registration cards show
// them: the one waited for says so and is busy, the others are disabled.
export const AuthProviderButtons = ({
  waitingFor,
  isDisabled = false,
  onSelect,
}: AuthProviderButtonsProps) => {
  const { t, i18n } = useLingui();

  return (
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
            isDisabled={isDisabled || (waitingFor !== undefined && !isWaiting)}
            onSelect={() => onSelect(provider.id)}
          />
        );
      })}
    </div>
  );
};
