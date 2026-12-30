import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useMemo, useRef } from "react";

import undoIcon from "@/assets/icons/undo.svg";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_SHEET_CLASS_NAME,
  INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { POP_IN_CLASS_NAME } from "@/constants/motion";
import { SceneContext } from "@/utils/module-scene/sceneContext";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  FOOTER_ROOM_CLASS_NAME,
  STICKY_FOOTER_CLASS_NAME,
  WIDE_DIALOG_CLASS_NAME,
} from "./SceneDialog.constants";
import type { SceneDialogProps } from "./SceneDialog.types";
import { useSceneState } from "./utils/useSceneState";

// The dialog of a scene: its title with the one way out, and whatever can be
// played with. Once something was changed it gets a footer with the way back
// to the person's own result; the scene is told that nothing is changed again
// and moves back by itself. The dialog knows no type of module.
export const SceneDialog = ({
  title,
  descriptionId,
  note,
  isWide = false,
  isStill = false,
  isOpen,
  onClose,
  children,
}: SceneDialogProps) => {
  const { t } = useLingui();
  const bodyRef = useRef<HTMLDivElement>(null);
  const { value, change } = useSceneState(isOpen);
  const isMoved = value !== undefined;
  const footerRoomClassName = isWide && !isStill ? FOOTER_ROOM_CLASS_NAME : "";
  const scene = useMemo(() => ({ value, change, note }), [value, change, note]);

  const handleReset = () => {
    change(undefined);
    // The button leaves with its press, so the focus goes to the scene.
    bodyRef.current?.focus({ preventScroll: true });
  };

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={onClose}
        aria-describedby={descriptionId}
        className={`${INFO_DIALOG_CLASS_NAME} ${INFO_DIALOG_SHEET_CLASS_NAME} ${INFO_DIALOG_STICKY_HEADER_CLASS_NAME} ${isWide ? WIDE_DIALOG_CLASS_NAME : ""} ${isMoved ? STICKY_FOOTER_CLASS_NAME : footerRoomClassName}`}
        title={<span className={INFO_DIALOG_TITLE_CLASS_NAME}>{title}</span>}
        actions={
          isMoved && (
            <Button
              type="ghost"
              variant="primary"
              onClick={handleReset}
              className={`mr-auto -ml-4 ${QUIET_BUTTON_CLASS_NAME} ${POP_IN_CLASS_NAME}`}
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
                  style={getIconMaskStyle(undoIcon)}
                />
                {t`Wróć do wyniku`}
              </span>
            </Button>
          )
        }
      >
        <div
          ref={bodyRef}
          tabIndex={-1}
          className="outline-none max-md:flex max-md:grow max-md:flex-col"
        >
          <SceneContext value={scene}>{children}</SceneContext>
        </div>
      </Modal>
    </DialogPortal>
  );
};
