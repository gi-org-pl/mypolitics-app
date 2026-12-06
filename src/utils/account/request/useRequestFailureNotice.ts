import { useLingui } from "@lingui/react/macro";
import type { AuthNoticeProps } from "@/components/account/AuthNotice/AuthNotice.types";
import type { AccountRequestFailure } from "@/types/auth";
import { toRetryMinutes } from "./toRetryMinutes";

// The red notice of an account request that failed: too many tries, with
// the time to wait, or the given sentence of what did not work.
export const useRequestFailureNotice = (
  failure: AccountRequestFailure | undefined,
  failedText: string,
): AuthNoticeProps | undefined => {
  const { t } = useLingui();

  if (!failure) return undefined;
  if (failure.kind === "failed") {
    return { title: t`Coś poszło nie tak`, text: failedText };
  }

  const minutes = toRetryMinutes(failure.retryAfterSeconds);

  return {
    title: t`Za dużo prób`,
    text:
      minutes === undefined
        ? t`Spróbuj ponownie za kilka minut.`
        : t`Spróbuj ponownie za ${minutes} min.`,
  };
};
