import { useLingui } from "@lingui/react/macro";
import { ACCOUNT_SUPPORT_EMAIL, getAuthProvider } from "@/constants/auth";
import type { SignInError } from "@/types/auth";
import { toRetryMinutes } from "@/utils/account/request/toRetryMinutes";

// The title and the sentence of the card for why the last sign-in did not
// work.
export const useSignInErrorText = (error: SignInError): [string, string] => {
  const { t, i18n } = useLingui();
  const provider = "provider" in error ? getAuthProvider(error.provider) : null;
  const name = provider?.name ?? "";
  const inflectedName = provider ? i18n._(provider.inflectedName) : "";

  switch (error.kind) {
    case "cancelled":
      return [
        t`Logowanie przerwane`,
        t`Logowanie przez ${inflectedName} zostało przerwane. Spróbuj jeszcze raz.`,
      ];
    case "provider-failed":
      return [
        t`Nie udało się zalogować przez ${inflectedName}`,
        t`Spróbuj jeszcze raz albo zaloguj się e-mailem i hasłem.`,
      ];
    case "address-unverified":
      return [
        t`Adres e-mail niepotwierdzony`,
        t`${name} nie potwierdził adresu e-mail tego konta, więc nie możemy go użyć do logowania.`,
      ];
    case "account-mismatch":
      return [
        t`Inne konto ${name}`,
        t`Ten adres e-mail jest już połączony z innym kontem ${name}. Zaloguj się tamtym kontem.`,
      ];
    case "suspended":
      return [
        t`To konto jest zawieszone`,
        t`Kontakt: ${ACCOUNT_SUPPORT_EMAIL}`,
      ];
    case "mfa-enabled":
      return [
        t`Logowanie dwuetapowe`,
        t`To konto ma logowanie dwuetapowe, więc nie można się do niego zalogować przez ${inflectedName}.`,
      ];
    case "invalid-credentials":
      return [
        t`Nieprawidłowy e-mail lub hasło`,
        t`Sprawdź oba pola i spróbuj jeszcze raz.`,
      ];
    case "email-not-verified":
      return [
        t`Najpierw potwierdź adres e-mail`,
        t`Link wysłaliśmy w wiadomości.`,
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
    case "mfa-expired":
      return [
        t`Logowanie wygasło`,
        t`Kod trzeba wpisać w ciągu 5 minut. Zaloguj się jeszcze raz.`,
      ];
    default:
      return [
        t`Coś poszło nie tak`,
        t`Nie udało się zalogować. Spróbuj jeszcze raz.`,
      ];
  }
};
