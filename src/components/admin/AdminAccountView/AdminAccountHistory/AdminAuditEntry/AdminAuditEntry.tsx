import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { PATHS } from "@/constants/paths";
import { toDateTime } from "@/utils/date/toDateTime";

import { AdminAuditActor } from "./AdminAuditActor/AdminAuditActor";
import type { AdminAuditEntryProps } from "./AdminAuditEntry.types";
import { AdminAuditWhat } from "./AdminAuditWhat/AdminAuditWhat";
import { toAuditTarget } from "./utils/toAuditTarget";

// One entry of the history: what happened - and to which other account,
// leading to it - in bold, who did it and when under it, and the reason the
// step was taken with. Roles from Google carry no reason of a person, so
// none is shown for them. Everything wraps.
export const AdminAuditEntry = ({
  entry,
  accountId,
  names,
  titles,
}: AdminAuditEntryProps) => {
  const { t, i18n } = useLingui();
  const { action, actorAccountId, reason, createdAt } = entry;
  const what = <AdminAuditWhat entry={entry} titles={titles} />;
  const targetId = toAuditTarget(entry, accountId);
  const target = targetId && (
    <Link to={PATHS.adminAccount(targetId)} className={TEXT_LINK_CLASS_NAME}>
      {names[targetId] ?? t`inne konto`}
    </Link>
  );

  return (
    <li className="flex flex-col gap-1 border-b border-gi-dark-ash py-3 text-sm leading-5 wrap-break-word text-gi-primary last:border-b-0">
      <p className="text-base leading-5 font-bold">
        {target ? (
          <Trans>
            {what}: {target}
          </Trans>
        ) : (
          what
        )}
      </p>
      <p className="text-gi-primary/70">
        <AdminAuditActor
          actorAccountId={actorAccountId}
          accountId={accountId}
          names={names}
        />
        {" · "}
        <time dateTime={createdAt}>{toDateTime(createdAt, i18n.locale)}</time>
      </p>
      {reason && action !== "ROLES_CHANGED" && (
        <p>
          <Trans>Powód: {reason}</Trans>
        </p>
      )}
    </li>
  );
};
