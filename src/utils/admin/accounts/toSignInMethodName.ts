import type { MessageDescriptor } from "@lingui/core";

import { SIGN_IN_METHOD_LABELS } from "@/constants/admin";
import type { SignInMethod } from "@/types/admin";

// The way an account signed in, in words: "Google". A way the app does not
// know yet is called by the fallback.
export const toSignInMethodName = (
  method: SignInMethod | undefined,
  translate: (label: MessageDescriptor) => string,
  fallback: string,
): string => (method ? translate(SIGN_IN_METHOD_LABELS[method]) : fallback);
