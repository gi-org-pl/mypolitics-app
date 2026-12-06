import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
  WAITING_QUIET_BUTTON_CLASS_NAME,
} from "@/constants/button";

import { AuthCard } from "../AuthCard/AuthCard";
import type { AccountSetupFormProps } from "./AccountSetupForm.types";
import { AccountSetupFormConsents } from "./AccountSetupFormConsents/AccountSetupFormConsents";
import { useAccountSetupForm } from "./utils/useAccountSetupForm";
import { useSetupTexts } from "./utils/useSetupTexts";

// The step after a first sign-in with a provider, before the account is
// made: the age declaration and the acceptance of the terms. The provider
// gives the name. It makes no request: the done button hands a complete
// setup out, and the sign-in then starts again with both.
//
// The done button is always the filled one, as the frames draw it. Pressed
// with something missing, it says what under each missing item and moves
// focus to the first of them. Nothing is focused when the step opens, so a
// phone keyboard does not cover it. While the page leaves for the provider,
// the done button stays filled with a spinner and everything else is drawn
// at 40%.
export const AccountSetupForm = ({
  provider,
  isWaiting = false,
  termsHref,
  privacyHref,
  headingLevel,
  cardLayout,
  headingId,
  descriptionId,
  onClose,
  isCloseDisabled,
  onSubmit,
  onCancel,
}: AccountSetupFormProps) => {
  const { t } = useLingui();
  const form = useAccountSetupForm({ isWaiting, onSubmit });
  const { messages, promise } = useSetupTexts(provider);

  return (
    <AuthCard
      heading={t`Prawie gotowe`}
      description={t`Zanim założymy konto, potwierdź dwie rzeczy.`}
      headingLevel={headingLevel}
      layout={cardLayout}
      headingId={headingId}
      descriptionId={descriptionId}
      onClose={onClose}
      isCloseDisabled={isCloseDisabled || isWaiting}
    >
      <form noValidate className="flex flex-col gap-4" onSubmit={form.submit}>
        <AccountSetupFormConsents
          ids={form.ids}
          isAgeDeclared={form.isAgeDeclared}
          hasAcceptedTerms={form.hasAcceptedTerms}
          ageMessage={
            form.issues.includes("age-not-declared")
              ? messages["age-not-declared"]
              : undefined
          }
          termsMessage={
            form.issues.includes("terms-not-accepted")
              ? messages["terms-not-accepted"]
              : undefined
          }
          isDisabled={isWaiting}
          termsHref={termsHref}
          privacyHref={privacyHref}
          onAgeChange={form.setIsAgeDeclared}
          onTermsChange={form.setHasAcceptedTerms}
        />

        <p className="pl-5.5 text-sm leading-[1.2] italic">{promise}</p>

        <div className="flex flex-wrap items-center justify-center">
          <Button
            type="primary"
            variant="primary"
            htmlType="submit"
            isLoading={isWaiting}
            className={`${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
          >
            {t`Gotowe`}
          </Button>
          <Button
            type="ghost"
            variant="primary"
            disabled={isWaiting}
            className={`${QUIET_BUTTON_CLASS_NAME} ${WAITING_QUIET_BUTTON_CLASS_NAME}`}
            onClick={onCancel}
          >
            {t`Anuluj`}
          </Button>
        </div>
      </form>
    </AuthCard>
  );
};
