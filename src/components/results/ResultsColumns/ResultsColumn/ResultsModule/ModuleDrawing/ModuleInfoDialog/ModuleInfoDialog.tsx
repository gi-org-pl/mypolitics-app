import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { ModuleIllustration } from "@/components/results/ModuleIllustration/ModuleIllustration";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { RESULT_MODULE_GLOSSARY_ENTRY } from "@/constants/glossary";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import type { ModuleInfoDialogProps } from "./ModuleInfoDialog.types";

// The explanation of a module: its title, a short illustration of how a
// module of its type works, and under it the description of its record - or,
// when the author wrote none, what the app's glossary says of its type - in
// the dialog the questionnaire explains its demographics in. The title and
// the description are written by a quiz author, so they are drawn as text
// and never as markup; the line breaks of the description are kept. The
// illustration is drawn anew every time the dialog opens, so it plays once
// for every opening. Closing the dialog
// hands the focus back to the action that opened it.
export const ModuleInfoDialog = ({
  type,
  title,
  description,
  isOpen,
  onClose,
}: ModuleInfoDialogProps) => {
  const { t, i18n } = useLingui();
  const descriptionId = useId();
  const glossary = findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[type]);
  // The author's words; without them, the glossary's words for the type.
  const text =
    toTrimmedText(description) ?? (glossary && i18n._(glossary.text));

  return (
    <DialogPortal>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {toTrimmedText(title) ?? t`Informacje`}
          </span>
        }
        actions={
          <Button
            type="primary"
            variant="primary"
            onClick={onClose}
            className={TALL_BUTTON_CLASS_NAME}
          >
            {t`Zamknij`}
          </Button>
        }
      >
        <div className="flex w-full min-w-0 flex-col gap-4">
          <div
            data-testid="module-info-illustration"
            className="w-full min-w-0 rounded-2xl bg-gi-light-gray p-4 empty:hidden"
          >
            {isOpen && <ModuleIllustration type={type} />}
          </div>
          <p
            id={descriptionId}
            className={`${INFO_DIALOG_TEXT_CLASS_NAME} whitespace-pre-line`}
          >
            {text}
          </p>
        </div>
      </Modal>
    </DialogPortal>
  );
};
