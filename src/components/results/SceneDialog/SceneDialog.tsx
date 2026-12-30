import { Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_SHEET_CLASS_NAME,
  INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { SceneNoteContext } from "@/utils/module-scene/sceneNoteContext";

import { WIDE_DIALOG_CLASS_NAME } from "./SceneDialog.constants";
import type { SceneDialogProps } from "./SceneDialog.types";

// The dialog of a scene: its title with the one way out, and the scene, which
// draws the words of the quiz's author in their place. The dialog knows no
// type of module.
export const SceneDialog = ({
  title,
  descriptionId,
  note,
  isWide = false,
  isOpen,
  onClose,
  children,
}: SceneDialogProps) => {
  const { t } = useLingui();

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
        className={`${INFO_DIALOG_CLASS_NAME} ${INFO_DIALOG_SHEET_CLASS_NAME} ${INFO_DIALOG_STICKY_HEADER_CLASS_NAME} ${isWide ? WIDE_DIALOG_CLASS_NAME : ""}`}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
      >
        <div className="max-md:flex max-md:grow max-md:flex-col">
          <SceneNoteContext value={note}>{children}</SceneNoteContext>
        </div>
      </Modal>
    </DialogPortal>
  );
};
