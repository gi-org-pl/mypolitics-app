import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { AdminAccountNotice } from "@/types/admin";

// What the account view says after a step.
export const NOTICE_TEXTS: Record<AdminAccountNotice, MessageDescriptor> = {
  suspend: msg`Konto zawieszone.`,
  reinstate: msg`Konto przywrócone.`,
  "mfa-reset": msg`Logowanie dwuetapowe wyłączone.`,
  conflict: msg`Konto zmieniło się w międzyczasie. Pokazujemy aktualne.`,
};
