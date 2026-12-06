import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { PATHS } from "@/constants/paths";

import type { AdminAuditActorProps } from "./AdminAuditActor.types";

// Who took a step of the history: "automatycznie" for the Google groups,
// the account of the view by its name, any other account by its name (an
// admin, when the name could not be read), leading to that account.
export const AdminAuditActor = ({
  actorAccountId,
  accountId,
  names,
}: AdminAuditActorProps) => {
  const { t } = useLingui();

  if (!actorAccountId) return <Trans>automatycznie</Trans>;

  const name = names[actorAccountId] ?? t`administratora`;

  if (actorAccountId === accountId) return <Trans>przez {name}</Trans>;

  const actor = (
    <Link
      to={PATHS.adminAccount(actorAccountId)}
      className={TEXT_LINK_CLASS_NAME}
    >
      {name}
    </Link>
  );

  return <Trans>przez {actor}</Trans>;
};
