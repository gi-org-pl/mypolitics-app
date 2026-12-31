import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import {
  CONSENT_DIALOG_BUTTONS_CLASS_NAME,
  CONSENT_DIALOG_TITLE_CLASS_NAME,
  CONSENT_POLICY_PATH,
} from "@/constants/consent";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { getConsentCategories } from "@/utils/consent/getConsentCategories";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentButton } from "../../ConsentButton/ConsentButton";
import { ConsentCategoryToggle } from "./ConsentCategoryToggle/ConsentCategoryToggle";
import { CONSENT_SCRIPTS } from "./ConsentPreferences.constants";
import type { ConsentPreferencesProps } from "./ConsentPreferences.types";
import { useConsentPreferences } from "./utils/useConsentPreferences";

// The preferences of the cookie dialog, as in the legacy app: a switch per
// script with what it is used for, then accepting the selection - the
// leading button once something was switched - refusing all and accepting
// all. Under the title, a link to the cookies section of the privacy
// policy, which closes the preferences so the policy can be read (owner,
// 2026-12-05). On a low screen the list scrolls and the buttons stay in
// sight; a very low one scrolls as a whole.
export const ConsentPreferences = ({ titleId }: ConsentPreferencesProps) => {
  const { t } = useLingui();
  const asked = getConsentCategories();
  const { acceptAll, rejectOptional, closeSettings } = useConsent();
  const { draft, hasChanged, switchScript, acceptSelection } =
    useConsentPreferences();

  return (
    <>
      <div className="-mx-1 min-h-32 overflow-y-auto px-1 pb-1">
        <h2
          id={titleId}
          className={`${CONSENT_DIALOG_TITLE_CLASS_NAME} text-2xl`}
        >
          <Trans>Cele przetwarzania Twoich danych</Trans>
        </h2>
        <p className="mt-3 text-[0.8rem]">
          <Trans>
            Więcej o plikach cookies w{" "}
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
        <div className="mt-4 flex flex-col gap-5">
          {CONSENT_SCRIPTS.filter(({ id }) => asked.includes(id)).map(
            (script) => (
              <ConsentCategoryToggle
                key={script.id}
                {...script}
                isOn={draft[script.id] === true}
                onChange={(isOn) => switchScript(script.id, isOn)}
              />
            ),
          )}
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
