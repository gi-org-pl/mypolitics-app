import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useState } from "react";
import { Link } from "react-router";

import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { CONSENT_POLICY_PATH, CONSENT_SCRIPTS } from "@/constants/consent";
import { INFO_DIALOG_TEXT_CLASS_NAME } from "@/constants/dialog";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentChoiceButtons } from "../../ConsentChoiceButtons/ConsentChoiceButtons";
import { ConsentSettingsCategory } from "./ConsentSettingsCategory/ConsentSettingsCategory";
import { CONSENT_SETTINGS_CATEGORIES } from "./ConsentSettingsForm.constants";

// The categories with their switches, starting from the choice in force
// (analytics off when there is none), then saving the switches as they
// are, refusing or accepting. Following the link to the policy closes the
// settings without a choice, so the policy is not hidden behind them.
export const ConsentSettingsForm = () => {
  const { t } = useLingui();
  const { hasConsent, save, closeSettings } = useConsent();
  const [isAnalyticsOn, setIsAnalyticsOn] = useState(() =>
    hasConsent("analytics"),
  );

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 text-gi-primary">
      <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
        <Trans>
          Wybierz, na które pliki cookies się zgadzasz.{" "}
          <Link
            to={CONSENT_POLICY_PATH}
            className={TEXT_LINK_CLASS_NAME}
            onClick={closeSettings}
          >
            Więcej w polityce prywatności
          </Link>
        </Trans>
      </p>

      <ul className="flex flex-col gap-3">
        {CONSENT_SETTINGS_CATEGORIES.map((category) => (
          <ConsentSettingsCategory
            key={category.id}
            {...category}
            scripts={CONSENT_SCRIPTS[category.id]}
            isRequired={category.id === "necessary"}
            isOn={category.id === "necessary" || isAnalyticsOn}
            onChange={setIsAnalyticsOn}
          />
        ))}
      </ul>

      <ConsentChoiceButtons>
        <Button
          type="ghost"
          variant="primary"
          className={QUIET_BUTTON_CLASS_NAME}
          onClick={() => save({ analytics: isAnalyticsOn })}
        >
          {t`Zapisz wybór`}
        </Button>
      </ConsentChoiceButtons>
    </div>
  );
};
