import type { MessageDescriptor } from "@lingui/core";
import { Trans, useLingui } from "@lingui/react/macro";

import arrowIcon from "@/assets/icons/arrow-right.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { toAccountRoleNames } from "@/utils/admin/accounts/toAccountRoleNames";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminAuditRoleChangeProps } from "./AdminAuditRoleChange.types";

// Roles the Google Workspace groups gave or took at a sign-in: the roles
// before, an arrow, the roles after. A screen reader hears "na" in place of
// the arrow.
export const AdminAuditRoleChange = ({ roles }: AdminAuditRoleChangeProps) => {
  const { t, i18n } = useLingui();

  if (!roles) return <Trans>Zmieniono role z Google</Trans>;

  const translate = (label: MessageDescriptor) => i18n._(label);
  const previous = toAccountRoleNames(roles.previous, translate) || t`brak`;
  const next = toAccountRoleNames(roles.next, translate) || t`brak`;
  const arrow = (
    <>
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} inline-block size-3.5 align-[-0.125em] mask-contain forced-colors:bg-[color:CanvasText]`}
        style={getIconMaskStyle(arrowIcon)}
      />
      <span className="sr-only">{t`na`}</span>
    </>
  );

  return (
    <Trans>
      Role z Google: {previous} {arrow} {next}
    </Trans>
  );
};
