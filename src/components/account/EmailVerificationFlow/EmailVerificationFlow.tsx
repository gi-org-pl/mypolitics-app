import { useLingui } from "@lingui/react/macro";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthDoneCard } from "@/components/account/AuthDoneCard/AuthDoneCard";
import { AuthEmailSentCard } from "@/components/account/AuthEmailSentCard/AuthEmailSentCard";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { EmailRequestForm } from "@/components/account/EmailRequestForm/EmailRequestForm";
import { NewPasswordForm } from "@/components/account/NewPasswordForm/NewPasswordForm";
import { PATHS } from "@/constants/paths";
import { useRequestFailureNotice } from "@/utils/account/request/useRequestFailureNotice";
import { useResendNotice } from "@/utils/account/request/useResendNotice";
import type { EmailVerificationFlowProps } from "./EmailVerificationFlow.types";
import { useEmailVerification } from "./utils/useEmailVerification";

// The page of the confirmation link (board 4, V13-V15): "Potwierdź adres"
// with the password, "Witamy na pokładzie!" once confirmed, "Link przestał
// działać" with the form for a new one, and "Sprawdź e-mail" after it.
export const EmailVerificationFlow = ({
  token,
}: EmailVerificationFlowProps) => {
  const { t } = useLingui();
  const { state, confirm, requestLink, resend } = useEmailVerification(token);
  const failure =
    state.step === "password" || state.step === "expired"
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

  if (state.step === "done") {
    return (
      <AuthDoneCard
        heading={t`Witamy na pokładzie!`}
        description={t`Czas zacząć tworzyć quizy! Ale zanim to, zaloguj się e-mailem i hasłem.`}
        actionLabel={t`Zaloguj się`}
        to={PATHS.signIn()}
      />
    );
  }

  if (state.step === "sent") {
    const { email } = state;

    return (
      <AuthEmailSentCard
        description={t`Wysłaliśmy link na ${email}. Kliknij go w ciągu 24 godzin, żeby potwierdzić swój adres e-mail.`}
        resendLabel={t`Wyślij link ponownie`}
        notice={resendNotice}
        isResending={state.isResending}
        signInHref={PATHS.signIn()}
        headingLevel={1}
        onResend={resend}
      />
    );
  }

  if (state.step === "expired") {
    return (
      <AuthCard
        heading={t`Link przestał działać`}
        description={t`Podaj ponownie swój adres e-mail, aby otrzymać nowy link.`}
        headingLevel={1}
      >
        {failureNotice && <AuthNotice {...failureNotice} />}
        <EmailRequestForm
          submitLabel={t`Wyślij nowy link`}
          isSubmitting={state.isSubmitting}
          emailIssue={state.emailIssue}
          onSubmit={requestLink}
        />
      </AuthCard>
    );
  }

  return (
    <AuthCard
      heading={t`Potwierdź adres`}
      description={t`Ustaw hasło, którym będziesz się logować. Może być to samo co przy rejestracji.`}
      headingLevel={1}
    >
      {failureNotice && <AuthNotice {...failureNotice} />}
      <NewPasswordForm
        label={t`Hasło`}
        submitLabel={t`Potwierdź adres`}
        isSubmitting={state.isSubmitting}
        onSubmit={confirm}
      />
    </AuthCard>
  );
};
