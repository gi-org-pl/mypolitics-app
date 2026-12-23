import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { AccountConsents } from "@/components/account/AccountConsents/AccountConsents";
import { AuthTextField } from "@/components/account/AuthTextField/AuthTextField";
import { PasswordField } from "@/components/account/PasswordField/PasswordField";
import { TurnstileWidget } from "@/components/account/TurnstileWidget/TurnstileWidget";
import {
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { useFieldIssueText } from "@/utils/account/field-issue/useFieldIssueText";
import type { SignUpFormProps } from "./SignUpForm.types";
import { useSignUpForm } from "./utils/useSignUpForm";

// The registration with an e-mail address: the name for the e-mails, the
// address, the password (12-128), the two declarations, Cloudflare's check
// when the build has its key, and "Załóż konto". "Załóż konto" waits for
// the check. What is wrong stands under each field.
export const SignUpForm = ({
  isSubmitting,
  isDisabled = false,
  captchaSiteKey,
  captchaResetKey,
  apiIssues,
  termsHref,
  privacyHref,
  onSubmit,
  onCaptchaUnavailable,
  onCaptchaReady,
}: SignUpFormProps) => {
  const { t, i18n } = useLingui();
  const issueText = useFieldIssueText();
  const isFieldDisabled = isSubmitting || isDisabled;
  const form = useSignUpForm({
    isLocked: isFieldDisabled,
    apiIssues,
    onSubmit,
  });
  const isWaitingForCaptcha =
    captchaSiteKey !== undefined && form.captchaToken === undefined;

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
      <AuthTextField
        label={t`Jak mamy się do Ciebie zwracać?`}
        placeholder={t`Imię`}
        autoComplete="given-name"
        value={form.name}
        error={issueText(form.issues.name)}
        inputRef={form.nameRef}
        disabled={isFieldDisabled}
        onValueChange={form.setName}
      />
      <AuthTextField
        label={t`E-mail`}
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        value={form.email}
        error={issueText(form.issues.email)}
        inputRef={form.emailRef}
        disabled={isFieldDisabled}
        onValueChange={form.setEmail}
      />
      <PasswordField
        label={t`Hasło`}
        isNew
        value={form.password}
        error={issueText(form.issues.password)}
        inputRef={form.passwordRef}
        disabled={isFieldDisabled}
        onValueChange={form.setPassword}
      />
      <AccountConsents
        ids={form.consentIds}
        isAgeDeclared={form.isAgeDeclared}
        hasAcceptedTerms={form.hasAcceptedTerms}
        ageMessage={
          form.issues.age
            ? t`Konto mogą założyć osoby, które mają ukończone 16 lat.`
            : undefined
        }
        termsMessage={
          form.issues.terms
            ? t`Żeby założyć konto, zaakceptuj Regulamin i Politykę prywatności.`
            : undefined
        }
        isDisabled={isFieldDisabled}
        termsHref={termsHref}
        privacyHref={privacyHref}
        onAgeChange={form.setIsAgeDeclared}
        onTermsChange={form.setHasAcceptedTerms}
      />
      {captchaSiteKey && (
        <TurnstileWidget
          siteKey={captchaSiteKey}
          language={i18n.locale}
          resetKey={captchaResetKey}
          onTokenChange={(token) => {
            form.setCaptchaToken(token);
            if (token) onCaptchaReady();
          }}
          onUnavailable={onCaptchaUnavailable}
        />
      )}
      <Button
        type="primary"
        variant="primary"
        htmlType="submit"
        isLoading={isSubmitting}
        disabled={isDisabled || isWaitingForCaptcha}
        className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
      >
        {t`Załóż konto`}
      </Button>
    </form>
  );
};
