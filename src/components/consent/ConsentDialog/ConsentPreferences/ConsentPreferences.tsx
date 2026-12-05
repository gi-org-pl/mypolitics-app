import { Trans, useLingui } from "@lingui/react/macro";

import {
  CONSENT_DIALOG_BUTTONS_CLASS_NAME,
  CONSENT_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/consent";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentButton } from "../../ConsentButton/ConsentButton";
import { ConsentCategoryToggle } from "./ConsentCategoryToggle/ConsentCategoryToggle";
import { CONSENT_SCRIPTS } from "./ConsentPreferences.constants";
import type { ConsentPreferencesProps } from "./ConsentPreferences.types";
import { useConsentPreferences } from "./utils/useConsentPreferences";

// The preferences of the cookie dialog, as in the legacy app: a switch per
// script with what it is used for, then accepting the selection - the
// leading button once something was switched - refusing all and accepting
// all.
export const ConsentPreferences = ({ titleId }: ConsentPreferencesProps) => {
  const { t } = useLingui();
  const { acceptAll, rejectOptional } = useConsent();
  const { draft, hasChanged, switchScript, acceptSelection } =
    useConsentPreferences();

  return (
    <>
      <div>
        <h2
          id={titleId}
          className={`${CONSENT_DIALOG_TITLE_CLASS_NAME} text-2xl`}
        >
          <Trans>Cele przetwarzania Twoich danych</Trans>
        </h2>
        <div className="mt-4 flex flex-col gap-8">
          {CONSENT_SCRIPTS.map((script) => (
            <ConsentCategoryToggle
              key={script.id}
              {...script}
              isOn={draft[script.id]}
              onChange={(isOn) => switchScript(script.id, isOn)}
            />
          ))}
        </div>
      </div>
      <div className={CONSENT_DIALOG_BUTTONS_CLASS_NAME}>
        <ConsentButton
          tone={hasChanged ? "dark" : "light"}
          onClick={acceptSelection}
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
