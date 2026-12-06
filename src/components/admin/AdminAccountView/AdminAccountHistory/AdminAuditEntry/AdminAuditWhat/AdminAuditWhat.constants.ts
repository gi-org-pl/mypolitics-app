import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AccountAuditAction } from "@/types/admin";

// The steps on an account itself, as the history names them.
export const ACCOUNT_STEP_TEXTS: Partial<
  Record<AccountAuditAction, MessageDescriptor>
> = {
  SUSPENDED: msg`Zawieszono`,
  REINSTATED: msg`Przywrócono`,
  MFA_RESET: msg`Wyłączono logowanie dwuetapowe`,
};
