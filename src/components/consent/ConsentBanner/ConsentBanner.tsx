import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { Link } from "react-router";

import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { CONSENT_POLICY_PATH } from "@/constants/consent";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentChoiceButtons } from "../ConsentChoiceButtons/ConsentChoiceButtons";

// The question about cookies, for a person who has not chosen yet or whose
// choice no longer holds. It is not a dialog: it does not take the focus or
// block the page, and it is gone once the person chooses. It stays away
// while the settings are open, and before the stored choice is read.
export const ConsentBanner = () => {
  const { t } = useLingui();
  const { state, isSettingsOpen, openSettings } = useConsent();
  const titleId = useId();

  if (state.status !== "undecided" || isSettingsOpen) return null;

  return (
    <section
      aria-labelledby={titleId}
      className="w-full border-t border-[#d4e1e4] bg-white text-gi-primary shadow-[0_-4px_16px_rgba(0,54,66,0.08)] print:hidden"
    >
      <div className="mx-auto box-content flex max-w-300 flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8">
        <div className="flex min-w-0 flex-col gap-1 text-sm leading-normal">
          <p id={titleId} className="text-base font-bold">
            <Trans>Pliki cookies</Trans>
          </p>
          <p>
            <Trans>
              Używamy plików cookies niezbędnych do działania serwisu. Za Twoją
              zgodą także analitycznych, żeby wiedzieć, jak korzystasz z
              myPolitics. Wybór zmienisz w każdej chwili w stopce.{" "}
              <Link to={CONSENT_POLICY_PATH} className={TEXT_LINK_CLASS_NAME}>
                Więcej w polityce prywatności
              </Link>
            </Trans>
          </p>
        </div>
        <ConsentChoiceButtons>
          <Button
            type="ghost"
            variant="primary"
            className={QUIET_BUTTON_CLASS_NAME}
            onClick={openSettings}
          >
            {t`Ustawienia`}
          </Button>
        </ConsentChoiceButtons>
      </div>
    </section>
  );
};
