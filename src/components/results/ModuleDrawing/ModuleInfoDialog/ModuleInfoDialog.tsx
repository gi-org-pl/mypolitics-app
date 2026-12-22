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
import { useOpeningCount } from "./utils/useOpeningCount";

// The explanation of a module: its title, a short illustration of how a
// module of its type works, what the glossary says of its type - what it
// computes and how to read it, the same for every quiz - and under that the
// description of its record when the author wrote one, in the dialog the
// questionnaire explains its demographics in. The title and the description
// are written by a quiz author, so they are drawn as text and never as
// markup; the line breaks of the description are kept. The illustration is
// drawn anew every time the dialog opens, so it plays once for every
// opening, and it stays while the dialog fades out, so the picture does not
// go before the dialog does. Closing the dialog hands the focus back to the
// action that opened it.
export const ModuleInfoDialog = ({
  type,
  title,
  description: authorDescription,
  isOpen,
  onClose,
}: ModuleInfoDialogProps) => {
  const { t, i18n } = useLingui();
  const descriptionId = useId();
  const explanation = findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[type]);
  const description = toTrimmedText(authorDescription);
  const openingCount = useOpeningCount(isOpen);

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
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
            <ModuleIllustration key={openingCount} type={type} />
          </div>
          <div id={descriptionId} className="flex flex-col gap-3">
            {explanation && (
              <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
                {i18n._(explanation.text)}
              </p>
            )}
            {description && (
              <p
                className={`${INFO_DIALOG_TEXT_CLASS_NAME} whitespace-pre-line`}
              >
                {description}
              </p>
            )}
          </div>
        </div>
      </Modal>
    </DialogPortal>
  );
};
