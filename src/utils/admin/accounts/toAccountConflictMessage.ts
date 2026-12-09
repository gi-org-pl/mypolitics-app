import type { MessageDescriptor } from "@lingui/core";

import { ACCOUNT_CONFLICT_MESSAGES } from "@/constants/admin";
import type { AdminFailure } from "@/types/admin";

// The words of a refusal (409) of an account step that the panel knows:
// the own account, the last admin, two-step sign-in off already. None for
// any other failure.
export const toAccountConflictMessage = (
  failure: AdminFailure,
): MessageDescriptor | undefined =>
  failure.kind === "conflict" &&
  failure.message !== undefined &&
  Object.hasOwn(ACCOUNT_CONFLICT_MESSAGES, failure.message)
    ? ACCOUNT_CONFLICT_MESSAGES[failure.message]
    : undefined;
