import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
  WAITING_QUIET_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { AuthCard } from "../AuthCard/AuthCard";
import { AuthSwitchLink } from "../AuthSwitchLink/AuthSwitchLink";
import { AuthTextField } from "../AuthTextField/AuthTextField";
import type { MfaCodeFormProps } from "./MfaCodeForm.types";
import { useMfaCodeForm } from "./utils/useMfaCodeForm";
import { useMfaTexts } from "./utils/useMfaTexts";

// The second step of a sign-in with a password, for an account with two-step
// sign-in: the code from the authenticator app, or one of the recovery
// codes. What is wrong - with the press or with the code - stands under the
// field. "Wróć do logowania" gives the sign-in card back.
export const MfaCodeForm = ({
  method,
  isSubmitting,
  error,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  onSubmit,
  onMethodChange,
  onBack,
}: MfaCodeFormProps) => {
  const { t } = useLingui();
  const form = useMfaCodeForm({
    method,
    isLocked: isSubmitting,
    error,
    onSubmit,
  });
  const texts = useMfaTexts(method, form.issue, error);
  const isApp = method === "app";

  return (
    <AuthCard
      heading={texts.heading}
      description={texts.description}
      headingLevel={headingLevel}
      layout={cardLayout}
      headingId={headingId}
      descriptionId={descriptionId}
      onClose={onClose}
    >
      <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
        <AuthTextField
          label={texts.label}
          value={form.code}
          error={texts.fieldError}
          inputRef={form.inputRef}
          inputMode={isApp ? "numeric" : "text"}
          autoComplete="one-time-code"
          autoCapitalize="none"
          spellCheck={false}
          disabled={isSubmitting}
          onValueChange={form.setCode}
        />
        <div className="flex flex-col items-stretch gap-1">
          <Button
            type="primary"
            variant="primary"
            htmlType="submit"
            isLoading={isSubmitting}
            className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
          >
            {t`Zaloguj się`}
          </Button>
          <Button
            type="ghost"
            variant="primary"
            disabled={isSubmitting}
            className={`${QUIET_BUTTON_CLASS_NAME} ${WAITING_QUIET_BUTTON_CLASS_NAME}`}
            onClick={onMethodChange}
          >
            {texts.otherMethod}
          </Button>
        </div>
      </form>
      <AuthSwitchLink
        question={t`To nie Ty?`}
        label={t`Wróć do logowania`}
        onPress={onBack}
      />
    </AuthCard>
  );
};
