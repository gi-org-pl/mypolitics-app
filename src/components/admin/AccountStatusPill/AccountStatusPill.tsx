import { Badge } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { ACCOUNT_STATUS_LABELS } from "@/constants/admin";

import { STATUS_BADGE_TYPES } from "./AccountStatusPill.constants";
import type { AccountStatusPillProps } from "./AccountStatusPill.types";

// The status of an account: active in green, suspended in red.
export const AccountStatusPill = ({ status }: AccountStatusPillProps) => {
  const { i18n } = useLingui();

  return (
    <Badge
      size="small"
      variant="secondary"
      type={STATUS_BADGE_TYPES[status]}
      className="shrink-0 whitespace-nowrap"
    >
      {i18n._(ACCOUNT_STATUS_LABELS[status])}
    </Badge>
  );
};
