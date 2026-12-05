import { Trans, useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { CONSENT_POLICY_PATH } from "@/constants/consent";
import { TEXT_LINK_CLASS_NAME } from "@/constants/link";
import { PATHS } from "@/constants/paths";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentButton } from "../../ConsentButton/ConsentButton";
import {
  CONSENT_DIALOG_BUTTONS_CLASS_NAME,
  CONSENT_DIALOG_TITLE_CLASS_NAME,
} from "../ConsentDialog.constants";
import type { ConsentQuestionProps } from "./ConsentQuestion.types";

// The question of the cookie dialog, in the words of the legacy app (the
// advertising purpose and the old address of the foundation taken out):
// accept all, refuse all, or go to the preferences.
export const ConsentQuestion = ({ titleId }: ConsentQuestionProps) => {
  const { t } = useLingui();
  const { acceptAll, rejectOptional, openSettings } = useConsent();

  return (
    <div className="flex max-h-[66vh] flex-col">
      <div className="mb-4 flex max-w-full flex-col gap-3 overflow-y-auto text-[0.8rem]">
        <h2 id={titleId} className={CONSENT_DIALOG_TITLE_CLASS_NAME}>
          <Trans>Cenimy Twoją prywatność</Trans>
        </h2>
        <p>
          <Trans>
            Nasza strona internetowa używa plików cookies (tzw. ciasteczka) w
            celach statystycznych oraz funkcjonalnych. Dzięki nim możemy
            indywidualnie dostosować stronę do Twoich potrzeb. Podstawą
            przetwarzania cookies jest Twoja zgoda. W każdej chwili możesz
            cofnąć zgodę poprzez zmianę ustawień przeglądarki lub w sposób
            wskazany w naszej{" "}
            <Link to={CONSENT_POLICY_PATH} className={TEXT_LINK_CLASS_NAME}>
              polityce prywatności
            </Link>
            .
          </Trans>
        </p>
        <p>
          <Trans>
            Administratorem Twoich danych jest{" "}
            <a
              href={PATHS.generacjaInnowacja}
              target="_blank"
              rel="noreferrer"
              className={TEXT_LINK_CLASS_NAME}
            >
              Fundacja Generacja Innowacja
            </a>
            , ul. Twarda 18, 00-105 Warszawa, KRS 0001041229. Z pełnymi zasadami
            możesz zapoznać się w naszych dedykowanych klauzulach
            informacyjnych.
          </Trans>
        </p>
      </div>
      <div className={CONSENT_DIALOG_BUTTONS_CLASS_NAME}>
        <ConsentButton tone="dark" onClick={acceptAll}>
          {t`Akceptuję wszystkie`}
        </ConsentButton>
        <ConsentButton tone="light" onClick={rejectOptional}>
          {t`Odrzucam wszystkie`}
        </ConsentButton>
        <ConsentButton tone="light" onClick={openSettings}>
          {t`Ustawienia preferencji`}
        </ConsentButton>
      </div>
    </div>
  );
};
