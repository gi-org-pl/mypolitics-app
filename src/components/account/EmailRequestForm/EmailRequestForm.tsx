import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { AuthSwitchLink } from "@/components/account/AuthSwitchLink/AuthSwitchLink";
import { AuthTextField } from "@/components/account/AuthTextField/AuthTextField";
import {
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { useFieldIssueText } from "@/utils/account/field-issue/useFieldIssueText";
import type { EmailRequestFormProps } from "./EmailRequestForm.types";
import { useEmailRequestForm } from "./utils/useEmailRequestForm";

// One address and the button that sends a link to it (a new password, a
// new confirmation link), with the way back to the sign-in under it when
// the page has one. An empty or malformed address is said under the field.
export const EmailRequestForm = ({
  submitLabel,
  isSubmitting,
  emailIssue,
  backHref,
  onSubmit,
}: EmailRequestFormProps) => {
  const { t } = useLingui();
  const issueText = useFieldIssueText();
  const form = useEmailRequestForm({
    isLocked: isSubmitting,
    emailIssue,
    onSubmit,
  });

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
      <AuthTextField
        label={t`E-mail`}
        type="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        value={form.email}
        error={issueText(form.issue)}
        inputRef={form.emailRef}
        disabled={isSubmitting}
        onValueChange={form.setEmail}
      />
      <div className="flex flex-col items-stretch gap-1">
        <Button
          type="primary"
          variant="primary"
          htmlType="submit"
          isLoading={isSubmitting}
          className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
        >
          {submitLabel}
        </Button>
        {backHref && (
          <AuthSwitchLink label={t`Wróć do logowania`} to={backHref} />
        )}
      </div>
    </form>
  );
};
