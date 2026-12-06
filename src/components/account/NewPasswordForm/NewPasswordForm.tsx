import { Button } from "@gi-org-pl/athena";
import { PasswordField } from "@/components/account/PasswordField/PasswordField";
import {
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { useFieldIssueText } from "@/utils/account/field-issue/useFieldIssueText";
import type { NewPasswordFormProps } from "./NewPasswordForm.types";
import { useNewPasswordForm } from "./utils/useNewPasswordForm";

// A password being set and the button that saves it. It is checked by the
// API's rule, 12 to 128 characters, before it is sent; no hint stands under
// the field until something is wrong.
export const NewPasswordForm = ({
  label,
  submitLabel,
  isSubmitting,
  onSubmit,
}: NewPasswordFormProps) => {
  const issueText = useFieldIssueText();
  const form = useNewPasswordForm({ isLocked: isSubmitting, onSubmit });

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
      <PasswordField
        label={label}
        isNew
        value={form.password}
        error={issueText(form.issue)}
        inputRef={form.passwordRef}
        disabled={isSubmitting}
        onValueChange={form.setPassword}
      />
      <Button
        type="primary"
        variant="primary"
        htmlType="submit"
        isLoading={isSubmitting}
        className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
      >
        {submitLabel}
      </Button>
    </form>
  );
};
