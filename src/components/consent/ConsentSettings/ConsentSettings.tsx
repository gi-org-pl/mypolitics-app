import { Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { useConsent } from "@/utils/consent/useConsent";

import { ConsentSettingsForm } from "./ConsentSettingsForm/ConsentSettingsForm";

// The settings of cookie consent, opened from the banner or the footer, in
// the dialog of the app. The form inside is drawn anew at every opening, so
// it starts from the choice in force. Closing the dialog changes nothing.
export const ConsentSettings = () => {
  const { t } = useLingui();
  const { isSettingsOpen, closeSettings } = useConsent();

  return (
    <DialogPortal>
      <Modal
        isOpen={isSettingsOpen}
        onClose={closeSettings}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Ustawienia plików cookies`}
          </span>
        }
      >
        {isSettingsOpen && <ConsentSettingsForm />}
      </Modal>
    </DialogPortal>
  );
};
