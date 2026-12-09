import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import { toRetryMinutes } from "@/utils/account/request/toRetryMinutes";
import type {
  MfaCodeError,
  MfaCodeIssue,
  MfaMethod,
} from "../MfaCodeForm.types";

// The words of the code step for one kind of code, and the sentence under
// the field for what the press or the API found wrong.
export const useMfaTexts = (
  method: MfaMethod,
  issue: MfaCodeIssue | undefined,
  error: MfaCodeError | undefined,
) => {
  const { t } = useLingui();
  const isApp = method === "app";

  const toErrorText = (current: MfaCodeError): string => {
    if (current.kind === "invalid-code") {
      return current.attemptsLeft > 0
        ? t({
            message: plural(current.attemptsLeft, {
              one: "Nieprawidłowy kod. Została # próba.",
              few: "Nieprawidłowy kod. Zostały # próby.",
              many: "Nieprawidłowy kod. Zostało # prób.",
              other: "Nieprawidłowy kod. Zostało # prób.",
            }),
          })
        : t`Nieprawidłowy kod.`;
    }
    if (current.kind === "rate-limited") {
      const minutes = toRetryMinutes(current.retryAfterSeconds);
      return minutes === undefined
        ? t`Za dużo prób. Spróbuj ponownie za kilka minut.`
        : t`Za dużo prób. Spróbuj ponownie za ${minutes} min.`;
    }
    return t`Nie udało się sprawdzić kodu. Spróbuj jeszcze raz.`;
  };

  const issueTexts: Record<MfaCodeIssue, string> = {
    "app-code-malformed": t`Wpisz 6 cyfr z aplikacji.`,
    "recovery-code-missing": t`Wpisz kod zapasowy.`,
  };

  return {
    heading: isApp ? t`Kod z aplikacji` : t`Kod zapasowy`,
    description: isApp
      ? t`Wpisz 6 cyfr autoryzujących z aplikacji.`
      : t`Wpisz jeden z kodów zapisanych przy włączaniu logowania dwuetapowego.`,
    label: isApp ? t`Kod` : t`Kod zapasowy`,
    otherMethod: isApp ? t`Użyj kodu zapasowego` : t`Użyj kodu z aplikacji`,
    fieldError: issue
      ? issueTexts[issue]
      : error
        ? toErrorText(error)
        : undefined,
  };
};
