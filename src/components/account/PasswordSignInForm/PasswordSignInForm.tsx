import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";
import {
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { useFieldIssueText } from "@/utils/account/field-issue/useFieldIssueText";
import { AuthTextField } from "../AuthTextField/AuthTextField";
import { PasswordField } from "../PasswordField/PasswordField";
import type { PasswordSignInFormProps } from "./PasswordSignInForm.types";
import { usePasswordSignInForm } from "./utils/usePasswordSignInForm";

// The sign-in with an e-mail address and a password: the two fields, the
// way to a new password, and "Zaloguj się". A press with a field empty or an
// address that is not one says so under the field and focuses it; nothing is
// sent. While the request is on its way the button keeps a spinner and the
// fields are locked; while Google is waited for, the form is disabled.
export const PasswordSignInForm = ({
  isSubmitting,
  isDisabled = false,
  emailIssue,
  passwordResetHref,
  onSubmit,
  onLeave,
}: PasswordSignInFormProps) => {
  const { t } = useLingui();
  const issueText = useFieldIssueText();
  const form = usePasswordSignInForm({
    isLocked: isSubmitting || isDisabled,
    emailIssue,
    onSubmit,
  });
  const isFieldDisabled = isSubmitting || isDisabled;

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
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
      <div className="flex flex-col gap-1.5">
        <PasswordField
          label={t`Hasło`}
          value={form.password}
          error={issueText(form.issues.password)}
          inputRef={form.passwordRef}
          disabled={isFieldDisabled}
          onValueChange={form.setPassword}
        />
        <Link
          to={passwordResetHref}
          className={`self-end text-sm leading-5 ${TEXT_LINK_CLASS_NAME}`}
          onClick={onLeave}
        >
          {t`Nie pamiętasz hasła?`}
        </Link>
      </div>
      <Button
        type="primary"
        variant="primary"
        htmlType="submit"
        isLoading={isSubmitting}
        disabled={isDisabled}
        className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
      >
        {t`Zaloguj się`}
      </Button>
    </form>
  );
};
