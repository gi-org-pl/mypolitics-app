import { useLingui } from "@lingui/react/macro";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthDivider } from "@/components/account/AuthDivider/AuthDivider";
import { AuthDoneCard } from "@/components/account/AuthDoneCard/AuthDoneCard";
import { AuthEmailSentCard } from "@/components/account/AuthEmailSentCard/AuthEmailSentCard";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { AuthProviderButtons } from "@/components/account/AuthProviderButtons/AuthProviderButtons";
import { EmailRequestForm } from "@/components/account/EmailRequestForm/EmailRequestForm";
import { NewPasswordForm } from "@/components/account/NewPasswordForm/NewPasswordForm";
import { PATHS } from "@/constants/paths";
import { useRequestFailureNotice } from "@/utils/account/request/useRequestFailureNotice";
import { useResendNotice } from "@/utils/account/request/useResendNotice";
import { useGoogleSignInLeave } from "@/utils/auth/useGoogleSignInLeave";
import type { PasswordResetFlowProps } from "./PasswordResetFlow.types";
import { usePasswordReset } from "./utils/usePasswordReset";

// The page of a new password (board 4, V16-V20): "Nie pamiętasz hasła?"
// with the address and Google, "Sprawdź e-mail" that never says whether the
// address has an account, "Ustaw nowe hasło" from the link, "Hasło
// zmienione", and "Link przestał działać" with the address again.
export const PasswordResetFlow = ({ token }: PasswordResetFlowProps) => {
  const { t } = useLingui();
  const { state, requestLink, resend, setPassword } = usePasswordReset(token);
  const google = useGoogleSignInLeave(PATHS.home);
  const failure =
    state.step === "request" || state.step === "password"
      ? state.failure
      : undefined;
  const failureNotice = useRequestFailureNotice(
    failure,
    t`Nie udało się. Spróbuj jeszcze raz.`,
  );
  const resendNotice = useResendNotice(
    state.step === "sent" ? state.resend : undefined,
    state.step === "sent" ? state.retryAfterSeconds : undefined,
  );
  const googleButtons = (
    <>
      <AuthDivider />
      <AuthProviderButtons
        waitingFor={google.waitingFor}
        onSelect={google.leave}
      />
    </>
  );

  if (state.step === "done") {
    return (
      <AuthDoneCard
        heading={t`Hasło zmienione`}
        description={t`Zaloguj się nowym hasłem.`}
        actionLabel={t`Zaloguj się`}
        to={PATHS.signIn()}
      />
    );
  }

  if (state.step === "sent") {
    const { email } = state;

    return (
      <AuthEmailSentCard
        description={t`Wysłaliśmy wiadomość z linkiem na ${email}`}
        resendLabel={t`Wyślij ponownie`}
        notice={resendNotice}
        isResending={state.isResending}
        signInHref={PATHS.signIn()}
        headingLevel={1}
        onResend={resend}
      >
        {googleButtons}
      </AuthEmailSentCard>
    );
  }

  if (state.step === "password") {
    return (
      <AuthCard heading={t`Ustaw nowe hasło`} headingLevel={1}>
        {failureNotice && <AuthNotice {...failureNotice} />}
        <NewPasswordForm
          label={t`Nowe hasło`}
          submitLabel={t`Zapisz hasło`}
          isSubmitting={state.isSubmitting}
          onSubmit={setPassword}
        />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      heading={
        state.isExpired ? t`Link przestał działać` : t`Nie pamiętasz hasła?`
      }
      description={
        state.isExpired
          ? t`Podaj ponownie swój adres e-mail, aby otrzymać nowy link.`
          : t`Pomożemy!`
      }
      headingLevel={1}
    >
      {failureNotice && <AuthNotice {...failureNotice} />}
      <EmailRequestForm
        submitLabel={state.isExpired ? t`Wyślij nowy link` : t`Wyślij link`}
        isSubmitting={state.isSubmitting}
        emailIssue={state.emailIssue}
        backHref={state.isExpired ? undefined : PATHS.signIn()}
        onSubmit={requestLink}
      />
      {!state.isExpired && googleButtons}
    </AuthCard>
  );
};
