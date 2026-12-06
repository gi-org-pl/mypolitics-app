import { Table } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import type { AdminAccount } from "@/types/admin";
import { toAccountRoleNames } from "@/utils/admin/accounts/toAccountRoleNames";
import { toLongDate } from "@/utils/date/toLongDate";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminAccountIdentity } from "../AdminAccountIdentity/AdminAccountIdentity";
import { AdminAccountState } from "../AdminAccountState/AdminAccountState";
import type { AdminAccountTableProps } from "./AdminAccountTable.types";

// The accounts of a page as Athena's table, from a tablet up: who, the
// roles, the status and the day the account was made, in columns of fixed
// shares so they stay put from page to page. The name leads to the account;
// the arrow at the end of the row leads there too, for the mouse.
export const AdminAccountTable = ({ accounts }: AdminAccountTableProps) => {
  const { t, i18n } = useLingui();

  return (
    <Table<AdminAccount>
      isMobileScrollable={false}
      data={accounts}
      getRowKey={(account) => account.id}
      columns={[
        {
          key: "account",
          width: "40%",
          header: t`Konto`,
          render: (account) => (
            <Link
              to={PATHS.adminAccount(account.id)}
              className={`block rounded-sm hover:underline ${FOCUS_CLASS_NAME}`}
            >
              <AdminAccountIdentity account={account} />
            </Link>
          ),
        },
        {
          key: "roles",
          width: "22%",
          header: t`Role`,
          render: (account) => (
            <span className="font-normal whitespace-normal">
              {toAccountRoleNames(account.roles, (label) => i18n._(label))}
            </span>
          ),
        },
        {
          key: "status",
          width: "20%",
          header: t`Status`,
          render: (account) => <AdminAccountState account={account} />,
        },
        {
          key: "created",
          width: "14%",
          header: t`Założone`,
          render: (account) => (
            <span className="font-normal">
              {toLongDate(account.createdAt, i18n.locale)}
            </span>
          ),
        },
      ]}
      actions={(account) => (
        <Link
          to={PATHS.adminAccount(account.id)}
          tabIndex={-1}
          aria-hidden
          className="inline-flex size-8 items-center justify-center rounded-full hover:bg-gi-ash"
        >
          <span
            className={`${LINK_ICON_MASK_CLASS_NAME} size-4 bg-gi-primary mask-contain`}
            style={getIconMaskStyle(arrowIcon)}
          />
        </Link>
      )}
    />
  );
};
