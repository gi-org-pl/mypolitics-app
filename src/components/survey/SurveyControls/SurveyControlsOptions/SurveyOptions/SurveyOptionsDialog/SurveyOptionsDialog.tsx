import { Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_SHEET_CLASS_NAME,
  INFO_DIALOG_STICKY_HEADER_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { swipeOffFlag } from "@/utils/survey/swipe/swipeFlags";
import { useIsSwipeOn } from "@/utils/survey/swipe/useIsSwipeOn";

import { CheckpointsOption } from "./CheckpointsOption/CheckpointsOption";
import { DemographicsOption } from "./DemographicsOption/DemographicsOption";
import type { SurveyOptionsDialogProps } from "./SurveyOptionsDialog.types";
import { SwipeOption } from "./SwipeOption/SwipeOption";

// The options of the quiz being taken, one block under another: a new option
// is a new block. A change counts at once, so there is nothing to confirm.
export const SurveyOptionsDialog = ({
  hasCheckpoints,
  canSwipe,
  hasDemographics,
  areCheckpointsOn,
  onCheckpointsChange,
  onClose,
}: SurveyOptionsDialogProps) => {
  const { t } = useLingui();
  const isSwipeOn = useIsSwipeOn();

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen
        onClose={onClose}
        className={`${INFO_DIALOG_CLASS_NAME} ${INFO_DIALOG_SHEET_CLASS_NAME} ${INFO_DIALOG_STICKY_HEADER_CLASS_NAME}`}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            <Trans>Opcje quizu</Trans>
          </span>
        }
      >
        <div className="flex w-full flex-col gap-2">
          {hasCheckpoints && (
            <CheckpointsOption
              isOn={areCheckpointsOn}
              onChange={onCheckpointsChange}
            />
          )}
          {canSwipe && (
            <SwipeOption
              isOn={isSwipeOn}
              onChange={(isOn) => swipeOffFlag.set(!isOn)}
            />
          )}
          {hasDemographics && <DemographicsOption />}
        </div>
      </Modal>
    </DialogPortal>
  );
};
