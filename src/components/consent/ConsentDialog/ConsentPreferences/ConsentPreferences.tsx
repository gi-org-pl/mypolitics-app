import { Trans, useLingui } from "@lingui/react/macro";
import { useState } from "react";
import { Link } from "react-router";

import { CONSENT_POLICY_PATH, CONSENT_SCRIPTS } from "@/constants/consent";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentButton } from "../../ConsentButton/ConsentButton";
import {
  CONSENT_DIALOG_BUTTONS_CLASS_NAME,
  CONSENT_DIALOG_TITLE_CLASS_NAME,
} from "../ConsentDialog.constants";
import { ConsentCategoryToggle } from "./ConsentCategoryToggle/ConsentCategoryToggle";
import { CONSENT_CATEGORIES } from "./ConsentPreferences.constants";
import type { ConsentPreferencesProps } from "./ConsentPreferences.types";

// The preferences of the cookie dialog, laid out as in the legacy app: a
// switch per category with what it is for, then accepting the selection -
// the leading button once something was switched - refusing all and
// accepting all. They start from the choice in force. Following the link
// to the policy closes them without a choice, so the policy is not hidden.
export const ConsentPreferences = ({ titleId }: ConsentPreferencesProps) => {
  const { t } = useLingui();
  const { hasConsent, save, acceptAll, rejectOptional, closeSettings } =
    useConsent();
  const [isAnalyticsOn, setIsAnalyticsOn] = useState(() =>
    hasConsent("analytics"),
  );
  const [hasChanged, setHasChanged] = useState(false);

  return (
    <>
      <div>
        <h2 id={titleId} className={CONSENT_DIALOG_TITLE_CLASS_NAME}>
          <Trans>Cele przetwarzania Twoich danych</Trans>
        </h2>
        <p className="mt-3 text-[0.8rem]">
          <Trans>
            Więcej w{" "}
            <Link
              to={CONSENT_POLICY_PATH}
              className={TEXT_LINK_CLASS_NAME}
              onClick={closeSettings}
            >
              polityce prywatności
            </Link>
            .
          </Trans>
        </p>
        <div className="mt-4 flex flex-col gap-8">
          {CONSENT_CATEGORIES.map((category) => (
            <ConsentCategoryToggle
              key={category.id}
              {...category}
              scripts={CONSENT_SCRIPTS[category.id]}
              isRequired={category.id === "necessary"}
              isOn={category.id === "necessary" || isAnalyticsOn}
              onChange={(isOn) => {
                setIsAnalyticsOn(isOn);
                setHasChanged(true);
              }}
            />
          ))}
        </div>
      </div>
      <div className={CONSENT_DIALOG_BUTTONS_CLASS_NAME}>
        <ConsentButton
          tone={hasChanged ? "dark" : "light"}
          onClick={() => save({ analytics: isAnalyticsOn })}
        >
          {t`Akceptuję wybrane`}
        </ConsentButton>
        <ConsentButton tone="light" onClick={rejectOptional}>
          {t`Odrzucam wszystkie`}
        </ConsentButton>
        <ConsentButton tone="light" onClick={acceptAll}>
          {t`Akceptuję wszystkie`}
        </ConsentButton>
      </div>
    </>
  );
};
