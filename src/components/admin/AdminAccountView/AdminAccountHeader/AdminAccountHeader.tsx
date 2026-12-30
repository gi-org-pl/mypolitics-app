import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AccountStatusPill } from "../../AccountStatusPill/AccountStatusPill";
import { AdminAccountActions } from "./AdminAccountActions/AdminAccountActions";
import type { AdminAccountHeaderProps } from "./AdminAccountHeader.types";
import { AdminAccountSuspension } from "./AdminAccountSuspension/AdminAccountSuspension";

// The head of an account, as the head of a quiz review: the way back to the
// list, who it is - the name (the e-mail without one) with the e-mail under
// it, both wrapping - its status, since when and why it is suspended, and
// the steps it allows.
export const AdminAccountHeader = ({
  account: { name, email, status, mfaEnabled },
  suspension,
  isOwn,
  onOpen,
}: AdminAccountHeaderProps) => (
  <header className="flex flex-col gap-4">
    <Link
      to={PATHS.adminAccounts}
      className={`flex w-fit items-center gap-2 rounded-lg text-sm leading-5 font-bold underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
    >
      <span
        aria-hidden
        className={`${LINK_ICON_MASK_CLASS_NAME} size-4 shrink-0 bg-gi-primary mask-contain`}
        style={getIconMaskStyle(arrowLeftIcon)}
      />
      <Trans>Konta</Trans>
    </Link>
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl leading-tight font-bold wrap-break-word md:text-2xl">
          {name ?? email}
        </h2>
        {name && (
          <p className="text-base leading-5 wrap-anywhere text-gi-primary/70">
            {email}
          </p>
        )}
      </div>
      <AccountStatusPill status={status} />
    </div>
    {status === "SUSPENDED" && suspension && (
      <AdminAccountSuspension suspension={suspension} />
    )}
    <AdminAccountActions
      status={status}
      mfaEnabled={mfaEnabled}
      isOwn={isOwn}
      onOpen={onOpen}
    />
  </header>
);
