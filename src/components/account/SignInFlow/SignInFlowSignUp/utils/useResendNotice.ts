import { useLingui } from "@lingui/react/macro";
import type { AuthNoticeProps } from "@/components/account/AuthNotice/AuthNotice.types";
import { toRetryMinutes } from "@/utils/account/toRetryMinutes";

// What the last "send the link again" ended in, as the notice of the
// "Sprawdź e-mail" card; nothing before the first one.
export const useResendNotice = (
  resend: "sent" | "rate-limited" | "failed" | undefined,
  retryAfterSeconds: number | undefined,
): AuthNoticeProps | undefined => {
  const { t } = useLingui();

  if (resend === "sent") {
    return {
      tone: "done",
      title: t`Wysłaliśmy nowy link`,
      text: t`Poprzedni link został dezaktywowany`,
    };
  }
  if (resend === "rate-limited") {
    const minutes = toRetryMinutes(retryAfterSeconds);
    return {
      title: t`Za dużo prób`,
      text:
        minutes === undefined
          ? t`Spróbuj ponownie za kilka minut.`
          : t`Spróbuj ponownie za ${minutes} min.`,
    };
  }
  if (resend === "failed") {
    return {
      title: t`Coś poszło nie tak`,
      text: t`Nie udało się wysłać linku. Spróbuj jeszcze raz.`,
    };
  }

  return undefined;
};
