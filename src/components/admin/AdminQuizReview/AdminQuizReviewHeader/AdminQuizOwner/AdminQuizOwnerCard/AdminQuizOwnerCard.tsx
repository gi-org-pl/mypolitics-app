import { Trans } from "@lingui/react/macro";
import { Link } from "react-router";

import personIcon from "@/assets/icons/person-glyph.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { PATHS } from "@/constants/paths";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizOwnerCardProps } from "./AdminQuizOwnerCard.types";
import { AdminQuizOwnerName } from "./AdminQuizOwnerName/AdminQuizOwnerName";

// Whose account it is: the initials, the name and the e-mail. For a viewer
// who may open the account it is all one link to it, which stands alone while
// the account is read.
export const AdminQuizOwnerCard = ({
  owner,
  isLinked = false,
}: AdminQuizOwnerCardProps) => {
  if (owner.kind === "none")
    return (
      <p className="flex min-h-10 items-center gap-3 leading-5 font-bold">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
          <span
            aria-hidden="true"
            className={`${ICON_MASK_CLASS_NAME} size-5 text-gi-dark-gray mask-contain forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(personIcon)}
          />
        </span>
        <Trans>Bez konta</Trans>
      </p>
    );

  const account = owner.kind === "account" ? owner.account : undefined;

  if (!isLinked)
    return (
      <div className="flex min-w-0 items-center gap-3">
        <AdminQuizOwnerName account={account} />
      </div>
    );

  return (
    <Link
      to={PATHS.adminAccount(
        owner.kind === "account" ? owner.account.id : owner.accountId,
      )}
      aria-busy={owner.kind === "loading"}
      className={`group flex min-w-0 items-center gap-3 rounded-xl ${FOCUS_CLASS_NAME}`}
    >
      <AdminQuizOwnerName account={account} />
    </Link>
  );
};
