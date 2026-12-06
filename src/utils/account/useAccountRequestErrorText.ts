import { useLingui } from "@lingui/react/macro";

import { toRetryMinutes } from "@/utils/account/toRetryMinutes";

// The sentence the account page shows when a request did not go through:
// too many tries, with the wait when the API names it, or the caller's
// sentence for a failure. Nothing for any other outcome - a done request, or
// one the caller says more about.
export const useAccountRequestErrorText = (failedText: string) => {
  const { t } = useLingui();

  return (
    outcome: { kind: string; retryAfterSeconds?: number } | undefined,
  ): string | undefined => {
    if (outcome?.kind === "rate-limited") {
      const minutes = toRetryMinutes(outcome.retryAfterSeconds);

      return minutes === undefined
        ? t`Za dużo prób. Spróbuj ponownie za kilka minut.`
        : t`Za dużo prób. Spróbuj ponownie za ${minutes} min.`;
    }

    return outcome?.kind === "failed" ? failedText : undefined;
  };
};
