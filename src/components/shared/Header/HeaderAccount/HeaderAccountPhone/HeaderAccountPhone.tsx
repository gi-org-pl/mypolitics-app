import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";
import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";
import {
  HEADER_PILL_CLASS_NAME,
  HEADER_PILL_IDLE_CLASS_NAME,
} from "@/constants/header";
import { PATHS } from "@/constants/paths";
import { canModerate } from "@/utils/admin/access/canModerate";
import { useSignOutAction } from "@/utils/auth/useSignOutAction";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";
import { ACCOUNT_ACTION_CLASS_NAME } from "./HeaderAccountPhone.constants";
import type { HeaderAccountPhoneProps } from "./HeaderAccountPhone.types";

// The account at the end of the phone menu: who is signed in, as a row drawn
// like the pills above it, then the person's quizzes (in a build with the
// editor), their account, the moderation panel for an admin and signing out,
// each a white pill with a hairline outline. Each closes the menu. The name is the only place the phone
// shows who is signed in, so a long one wraps and the row grows.
export const HeaderAccountPhone = ({
  account,
  onNavigate,
}: HeaderAccountPhoneProps) => {
  const { t } = useLingui();
  const action = useSignOutAction(onNavigate);

  return (
    <>
      <div
        className={`flex min-h-10 items-center justify-center gap-2 rounded-3xl py-1 pl-1 ${HEADER_PILL_CLASS_NAME} ${HEADER_PILL_IDLE_CLASS_NAME} hover:bg-gi-light-primary/10`}
      >
        <AccountAvatar
          displayName={account.name}
          size="small"
          className="bg-white"
        />
        <span className="min-w-0 text-center leading-[1.2] wrap-break-word">
          {account.name}
        </span>
      </div>
      {isEditorEnabled() && (
        <Button
          asChild
          type="outlined"
          variant="primary"
          size="regular"
          className={ACCOUNT_ACTION_CLASS_NAME}
        >
          <Link to={PATHS.editor} onClick={onNavigate}>
            {t`Moje quizy`}
          </Link>
        </Button>
      )}
      <Button
        asChild
        type="outlined"
        variant="primary"
        size="regular"
        className={ACCOUNT_ACTION_CLASS_NAME}
      >
        <Link to={PATHS.account} onClick={onNavigate}>
          {t`Konto`}
        </Link>
      </Button>
      {canModerate(account.roles) && (
        <Button
          asChild
          type="outlined"
          variant="primary"
          size="regular"
          className={ACCOUNT_ACTION_CLASS_NAME}
        >
          <Link to={PATHS.admin} onClick={onNavigate}>
            {t`Moderacja`}
          </Link>
        </Button>
      )}
      <Button
        type="outlined"
        variant="primary"
        size="regular"
        className={ACCOUNT_ACTION_CLASS_NAME}
        onClick={() => void action.signOut()}
      >
        {t`Wyloguj się`}
      </Button>
      {action.hasFailed && (
        <p
          role="alert"
          className="text-center text-sm leading-[1.2] text-gi-red"
        >
          {t`Nie udało się wylogować. Spróbuj jeszcze raz.`}
        </p>
      )}
    </>
  );
};
