import type { MessageDescriptor } from "@lingui/core";

import { ACCOUNT_ROLE_LABELS } from "@/constants/admin";
import type { AccountRole } from "@/types/admin";

// The roles of an account in words, the widest first, separated by commas:
// "Administrator, Autor".
export const toAccountRoleNames = (
  roles: AccountRole[],
  translate: (label: MessageDescriptor) => string,
): string =>
  (Object.keys(ACCOUNT_ROLE_LABELS) as AccountRole[])
    .filter((role) => roles.includes(role))
    .map((role) => translate(ACCOUNT_ROLE_LABELS[role]))
    .join(", ");
