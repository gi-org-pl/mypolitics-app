import { Trans, useLingui } from "@lingui/react/macro";

import googleMark from "@/assets/icons/google-mark.svg";
import { SignInProviderButton } from "@/components/account/SignInProviderButton/SignInProviderButton";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";

import type { AdminGoogleRequiredProps } from "./AdminGoogleRequired.types";

// A moderator signed in with a password: the API counts the admin and the
// reviewer role only in a session that started with Google, so the panel
// asks for that first.
export const AdminGoogleRequired = ({
  isWaiting = false,
  onContinue,
}: AdminGoogleRequiredProps) => {
  const { t } = useLingui();

  return (
    <div className={NOTICE_CARD_CLASS_NAME}>
      <h1 className="text-lg leading-[21px] font-bold">
        <Trans>Zaloguj się przez Google</Trans>
      </h1>
      <p>
        <Trans>
          Uprawnienia administratora i recenzenta działają po zalogowaniu kontem
          Google fundacji.
        </Trans>
      </p>
      <div className="w-full max-w-90">
        <SignInProviderButton
          mark={googleMark}
          label={t`Kontynuuj z Google`}
          isWaiting={isWaiting}
          onSelect={onContinue}
        />
      </div>
    </div>
  );
};
