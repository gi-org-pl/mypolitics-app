import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { toAccountRoleNames } from "@/utils/admin/accounts/toAccountRoleNames";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminAccountIdentity } from "../AdminAccountIdentity/AdminAccountIdentity";
import { AdminAccountState } from "../AdminAccountState/AdminAccountState";
import type { AdminAccountRowProps } from "./AdminAccountRow.types";

// One account of the list on a phone, as the rows of the quiz list: who it
// is, its status and roles under it, and the arrow to the account. The
// whole row is the link.
export const AdminAccountRow = ({ account }: AdminAccountRowProps) => {
  const { i18n } = useLingui();

  return (
    <li>
      <Link
        to={PATHS.adminAccount(account.id)}
        className={`flex min-h-14 items-center gap-3 rounded-2xl border border-gi-dark-ash bg-background px-4 py-3 text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
      >
        <span className="flex min-w-0 flex-1 flex-col items-start gap-2">
          <AdminAccountIdentity account={account} />
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <AdminAccountState account={account} />
            <span className="text-sm leading-4">
              {toAccountRoleNames(account.roles, (label) => i18n._(label))}
            </span>
          </span>
        </span>
        <span
          aria-hidden
          className={`${LINK_ICON_MASK_CLASS_NAME} size-4 shrink-0 bg-gi-primary mask-contain`}
          style={getIconMaskStyle(arrowIcon)}
        />
      </Link>
    </li>
  );
};
