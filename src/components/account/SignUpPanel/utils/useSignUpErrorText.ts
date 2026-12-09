import { useLingui } from "@lingui/react/macro";
import type { SignUpError } from "@/types/auth";
import { toRetryMinutes } from "@/utils/account/request/toRetryMinutes";

// The title and the sentence of the card for why the registration was not
// accepted.
export const useSignUpErrorText = (error: SignUpError): [string, string] => {
  const { t } = useLingui();

  switch (error.kind) {
    case "captcha-failed":
      return [
        t`Nie udało się potwierdzić, że nie jesteś botem`,
        t`Zaznacz pole Cloudflare jeszcze raz.`,
      ];
    case "captcha-unavailable":
      return [
        t`Rejestracja chwilowo nie działa`,
        t`Spróbuj za kilka minut albo załóż konto przez Google.`,
      ];
    case "terms-outdated":
      return [
        t`Regulamin się zmienił`,
        t`Odśwież stronę, przeczytaj nową wersję i spróbuj jeszcze raz.`,
      ];
    case "rate-limited": {
      const minutes = toRetryMinutes(error.retryAfterSeconds);
      return [
        t`Za dużo prób`,
        minutes === undefined
          ? t`Spróbuj ponownie za kilka minut.`
          : t`Spróbuj ponownie za ${minutes} min.`,
      ];
    }
    default:
      return [
        t`Coś poszło nie tak`,
        t`Nie udało się założyć konta. Spróbuj jeszcze raz.`,
      ];
  }
};
