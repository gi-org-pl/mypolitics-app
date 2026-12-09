import type { MessageDescriptor } from "@lingui/core";

import type { AdminFailure } from "@/types/admin";
import { toAccountConflictMessage } from "@/utils/admin/accounts/toAccountConflictMessage";
import { toAdminFailureMessage } from "@/utils/admin/toAdminFailureMessage";

// What an account dialog says when its step failed: a refusal of the API
// the panel knows in its own words, any other failure as every dialog of
// the panel says it.
export const toAccountDialogFailure = (
  failure: AdminFailure,
): MessageDescriptor =>
  toAccountConflictMessage(failure) ?? toAdminFailureMessage(failure);
