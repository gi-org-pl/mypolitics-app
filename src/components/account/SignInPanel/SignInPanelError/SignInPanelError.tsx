import { useLingui } from "@lingui/react/macro";

import { getAuthProvider } from "@/constants/auth";

import type { SignInPanelErrorProps } from "./SignInPanelError.types";

// Why the last sign-in did not work, in a red outlined box above the
// buttons. It is an alert: it is announced when it appears, and the buttons
// under it stay available for the next attempt.
export const SignInPanelError = ({ error }: SignInPanelErrorProps) => {
  const { t, i18n } = useLingui();
  const provider = "provider" in error ? getAuthProvider(error.provider) : null;
  const name = provider?.name ?? "";
  const inflectedName = provider ? i18n._(provider.inflectedName) : "";

  const texts: Record<
    SignInPanelErrorProps["error"]["kind"],
    [string, string]
  > = {
    cancelled: [
      t`Logowanie przerwane`,
      t`Logowanie przez ${inflectedName} zostało przerwane. Spróbuj jeszcze raz.`,
    ],
    "provider-failed": [
      t`${name} nie odpowiada`,
      t`Nie udało się zalogować przez ${inflectedName}. Spróbuj za chwilę.`,
    ],
    "address-unverified": [
      t`Adres e-mail niepotwierdzony`,
      t`${name} nie potwierdził adresu e-mail tego konta, więc nie możemy go użyć do logowania.`,
    ],
    "account-mismatch": [
      t`Inne konto ${name}`,
      t`Ten adres e-mail jest już połączony z innym kontem ${name}. Zaloguj się tamtym kontem.`,
    ],
    suspended: [
      t`Konto zawieszone`,
      t`To konto jest zawieszone. Napisz do nas: biuro@mypolitics.pl.`,
    ],
    "mfa-enabled": [
      t`Logowanie dwuetapowe`,
      t`To konto ma logowanie dwuetapowe, więc nie można się do niego zalogować przez ${inflectedName}.`,
    ],
    failed: [
      t`Coś poszło nie tak`,
      t`Nie udało się zalogować. Spróbuj jeszcze raz.`,
    ],
  };
  const [title, text] = texts[error.kind];

  return (
    <div
      role="alert"
      className="flex flex-col gap-0.5 rounded-2xl border border-gi-red bg-white px-4 py-3 text-sm leading-5 wrap-break-word text-gi-red"
    >
      <p className="font-bold">{title}</p>
      <p>{text}</p>
    </div>
  );
};
