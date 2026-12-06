import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AuthCard } from "@/components/account/AuthCard/AuthCard";
import { AuthLegalLinks } from "@/components/account/AuthLegalLinks/AuthLegalLinks";
import { AuthNotice } from "@/components/account/AuthNotice/AuthNotice";
import { ACCOUNT_TERMS_VERSION } from "@/constants/auth";
import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
  WAITING_BUTTON_CLASS_NAME,
  WAITING_QUIET_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { PATHS } from "@/constants/paths";
import { useDialogFocus } from "@/utils/dom/useDialogFocus";
import { useTermsAcceptance } from "./utils/useTermsAcceptance";

const noop = () => undefined;

// "Zmieniliśmy Regulamin" over a page that needs an account, when the
// account accepted terms that are no longer current (V35). It cannot be
// closed - not by Escape, not by a press beside it: the person accepts, or
// signs out. A modal in the middle from the tablet width up, a bottom sheet
// on a phone, as the sign-in dialog.
export const TermsUpdateDialog = () => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onKeyDown = useDialogFocus(dialogRef, noop);
  const { isBusy, error, accept, leave } = useTermsAcceptance();
  const date = i18n.date(new Date(`${ACCOUNT_TERMS_VERSION}T12:00:00Z`), {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-gi-dark-primary/40 md:items-center md:p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className="max-h-dvh w-full overflow-y-auto outline-none md:max-w-120"
        onKeyDown={onKeyDown}
      >
        <AuthCard
          heading={t`Zmieniliśmy Regulamin`}
          description={t`Żeby dalej tworzyć quizy, zaakceptuj wersję z ${date}.`}
          headingId={headingId}
          descriptionId={descriptionId}
          layout="sheet-on-phone"
        >
          {error && (
            <AuthNotice
              title={t`Coś poszło nie tak`}
              text={
                error === "terms-outdated"
                  ? t`Odśwież stronę, aby zobaczyć aktualny Regulamin.`
                  : t`Nie udało się. Spróbuj jeszcze raz.`
              }
            />
          )}
          <AuthLegalLinks termsHref={PATHS.terms} privacyHref={PATHS.privacy} />
          <div className="flex flex-col items-stretch gap-1">
            <Button
              type="primary"
              variant="primary"
              isLoading={isBusy}
              className={`w-full ${TALL_BUTTON_CLASS_NAME} ${WAITING_BUTTON_CLASS_NAME}`}
              onClick={accept}
            >
              {t`Akceptuję`}
            </Button>
            <Button
              type="ghost"
              variant="primary"
              disabled={isBusy}
              className={`${QUIET_BUTTON_CLASS_NAME} ${WAITING_QUIET_BUTTON_CLASS_NAME}`}
              onClick={leave}
            >
              {t`Wyloguj się`}
            </Button>
          </div>
        </AuthCard>
      </div>
    </div>,
    document.body,
  );
};
