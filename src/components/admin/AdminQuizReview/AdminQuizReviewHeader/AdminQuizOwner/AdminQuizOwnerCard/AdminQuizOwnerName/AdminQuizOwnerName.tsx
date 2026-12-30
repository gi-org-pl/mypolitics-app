import { Trans } from "@lingui/react/macro";

import { AccountAvatar } from "@/components/account/AccountAvatar/AccountAvatar";

import type { AdminQuizOwnerNameProps } from "./AdminQuizOwnerName.types";

// The initials, the name and the e-mail of an account, a line each. What does
// not fit is cut, and the tooltip has it whole.
export const AdminQuizOwnerName = ({ account }: AdminQuizOwnerNameProps) => {
  const name = account?.name ?? account?.email;

  return (
    <>
      <AccountAvatar
        displayName={name ?? ""}
        size="medium"
        className="shrink-0 bg-white"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span
          title={name}
          className="truncate leading-5 font-bold group-hover:underline"
        >
          {name ?? <Trans>Konto</Trans>}
        </span>
        {account?.name && (
          <span
            title={account.email}
            className="truncate text-sm leading-4.5 text-gi-dark-gray"
          >
            {account.email}
          </span>
        )}
      </span>
    </>
  );
};
