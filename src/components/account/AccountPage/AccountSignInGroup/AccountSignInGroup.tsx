import { useLingui } from "@lingui/react/macro";
import devicesIcon from "@/assets/icons/devices.svg";
import mailIcon from "@/assets/icons/mail.svg";
import signOutIcon from "@/assets/icons/sign-out.svg";
import { AccountIconButton } from "@/components/account/AccountIconButton/AccountIconButton";
import { AccountRow } from "@/components/account/AccountRow/AccountRow";
import { AccountRowGroup } from "@/components/account/AccountRowGroup/AccountRowGroup";
import { getAuthProvider } from "@/constants/auth";

import type { AccountSignInGroupProps } from "./AccountSignInGroup.types";

// "Logowanie": how the person signs in - the address of a password account,
// or Google with the address it vouches for - and signing out on every
// device. Changing the address or the password and two-step sign-in get
// their rows with their dialogs.
export const AccountSignInGroup = ({
  account,
  onSignOutEverywhere,
}: AccountSignInGroupProps) => {
  const { t } = useLingui();
  const google = getAuthProvider("google");

  return (
    <AccountRowGroup title={t`Logowanie`}>
      {account.signedInWith === "google" ? (
        <AccountRow
          icon={<img src={google.mark} alt="" className="size-5" />}
          label={t`Przez ${google.name}`}
          value={account.email}
        />
      ) : (
        <AccountRow icon={mailIcon} label={t`E-mail`} value={account.email} />
      )}
      <AccountRow
        icon={devicesIcon}
        label={t`Urządzenia`}
        value={t`Wyloguj wszędzie`}
        action={
          <AccountIconButton
            label={t`Wyloguj ze wszystkich urządzeń`}
            icon={signOutIcon}
            iconSize={18}
            onPress={onSignOutEverywhere}
          />
        }
      />
    </AccountRowGroup>
  );
};
