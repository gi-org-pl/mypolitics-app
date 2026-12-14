import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";

import type { AdminQuizOwnerProps } from "./AdminQuizOwner.types";

// Who the author of the quiz is, under its status: the account's name (or
// e-mail) with a link to its page in the panel, or that the quiz has no
// author. While the account is read, and when it cannot be, the link stands
// alone, named as the author's account.
export const AdminQuizOwner = ({ owner }: AdminQuizOwnerProps) => {
  if (owner.kind === "none")
    return (
      <p className="text-sm leading-5 text-gi-dark-gray">
        <Trans>Bez autora</Trans>
      </p>
    );

  const accountId =
    owner.kind === "account" ? owner.account.id : owner.accountId;

  return (
    <p className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 text-sm leading-5 text-gi-dark-gray">
      <Trans>Autor:</Trans>
      <Link
        to={PATHS.adminAccount(accountId)}
        aria-busy={owner.kind === "loading"}
        className={`rounded-sm font-bold wrap-anywhere text-gi-primary underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
      >
        {owner.kind === "account" ? (
          (owner.account.name ?? owner.account.email)
        ) : (
          <Trans>konto autora</Trans>
        )}
      </Link>
      {owner.kind === "account" && owner.account.name && (
        <span className="wrap-anywhere">{owner.account.email}</span>
      )}
    </p>
  );
};
