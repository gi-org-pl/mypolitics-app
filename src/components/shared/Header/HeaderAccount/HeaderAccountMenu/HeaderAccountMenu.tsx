import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";
import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";
import { getAuthProvider } from "@/constants/auth";
import {
  HEADER_PILL_CLASS_NAME,
  HEADER_PILL_IDLE_CLASS_NAME,
} from "@/constants/header";
import { PATHS } from "@/constants/paths";
import { canModerate } from "@/utils/admin/access/canModerate";
import { useSignOutAction } from "@/utils/auth/useSignOutAction";
import { isEditorEnabled } from "@/utils/editor/isEditorEnabled";
import { MENU_ITEM_CLASS_NAME } from "./HeaderAccountMenu.constants";
import type { HeaderAccountMenuProps } from "./HeaderAccountMenu.types";
import { useAccountMenu } from "./utils/useAccountMenu";

// The account in the wide header: a pill with the avatar and the name, which
// opens the account menu under it - who is signed in, with which address
// (and the Google mark for a Google session), the moderation panel for an
// admin, and signing out - with the person's quizzes (in a build with the
// editor) and their account before them.
//
// The pill is a disclosure button: the menu holds the identity as well as
// the action, so it is a group shown and hidden, not an ARIA menu. Escape
// anywhere inside closes it.
export const HeaderAccountMenu = ({ account }: HeaderAccountMenuProps) => {
  const { t } = useLingui();
  const menu = useAccountMenu();
  const action = useSignOutAction(menu.close);
  // The Google mark when this session started with Google; none for a
  // password.
  const provider =
    account.signedInWith === "google" ? getAuthProvider("google") : undefined;

  return (
    <div className="relative" onKeyDown={menu.onKeyDown}>
      <Button
        ref={menu.buttonRef}
        type="ghost"
        variant="primary"
        size="regular"
        aria-expanded={menu.isOpen}
        aria-controls={menu.menuId}
        className={`${HEADER_PILL_CLASS_NAME} ${HEADER_PILL_IDLE_CLASS_NAME} gap-2 pl-1`}
        onClick={menu.toggle}
      >
        <AccountAvatar
          displayName={account.name}
          size="small"
          className="bg-white"
        />
        <span className="max-w-40 truncate">{account.name}</span>
      </Button>

      {menu.isOpen && (
        <div
          ref={menu.menuRef}
          id={menu.menuId}
          role="group"
          aria-label={t`Konto`}
          className="absolute top-full right-0 z-50 mt-3 flex w-70 flex-col gap-1 rounded-2xl border border-gi-dark-ash bg-white p-2 text-gi-primary"
        >
          <div className="flex items-center gap-3 px-3 py-2">
            <AccountAvatar
              displayName={account.name}
              size="medium"
              className="bg-gi-light-primary/10"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-base leading-[1.2] font-bold wrap-break-word">
                {account.name}
              </p>
              <p className="flex min-w-0 items-center gap-1.5 text-sm leading-4 text-gi-primary/50">
                {provider && (
                  <img
                    src={provider.mark}
                    alt={provider.name}
                    className="size-3.5 shrink-0"
                  />
                )}
                <span className="truncate">{account.email}</span>
              </p>
            </div>
          </div>
          <hr className="border-gi-ash" />
          {isEditorEnabled() && (
            <Link to={PATHS.editor} className={MENU_ITEM_CLASS_NAME}>
              {t`Moje quizy`}
            </Link>
          )}
          <Link to={PATHS.account} className={MENU_ITEM_CLASS_NAME}>
            {t`Konto`}
          </Link>
          {canModerate(account.roles) && (
            <Link to={PATHS.admin} className={MENU_ITEM_CLASS_NAME}>
              {t`Moderacja`}
            </Link>
          )}
          <button
            type="button"
            className={MENU_ITEM_CLASS_NAME}
            onClick={() => void action.signOut()}
          >
            {t`Wyloguj się`}
          </button>
          {action.hasFailed && (
            <p
              role="alert"
              className="px-3 pb-1 text-sm leading-[1.2] text-gi-red"
            >
              {t`Nie udało się wylogować. Spróbuj jeszcze raz.`}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
