import { Badge } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { AccountStatusPill } from "../../../AccountStatusPill/AccountStatusPill";
import type { AdminAccountStateProps } from "./AdminAccountState.types";

// Where an account stands: its status, and a grey mark when its e-mail
// address is not confirmed yet.
export const AdminAccountState = ({
  account: { status, emailVerified },
}: AdminAccountStateProps) => (
  <span className="flex flex-wrap items-center gap-1.5">
    <AccountStatusPill status={status} />
    {!emailVerified && (
      <Badge
        size="small"
        variant="secondary"
        type="default"
        className="shrink-0 whitespace-nowrap"
      >
        <Trans>Niepotwierdzony e-mail</Trans>
      </Badge>
    )}
  </span>
);
