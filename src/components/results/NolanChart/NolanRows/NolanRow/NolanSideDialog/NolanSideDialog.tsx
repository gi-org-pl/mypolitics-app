import { Button, Modal } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { RankedRow } from "@/components/results/RankedRow/RankedRow";
import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { SIDE_TITLES } from "../../../NolanChart.constants";
import type { NolanSideDialogProps } from "./NolanSideDialog.types";
import { getListedTotal } from "./utils/getListedTotal";
import { getSideMembers } from "./utils/getSideMembers";
import { useSideDescription } from "./utils/useSideDescription";
import { useSideRows } from "./utils/useSideRows";

// What moves the taker towards one side of a compass axis, opened from the
// arrow at that end of the axis's row. The compass is the one module where
// the mark of a side does not open the card of an orientation: a side may
// hold several orientations, and together they make its value. The dialog
// lists them as the rows of a ranking, the strongest influence first, each
// bar the taker's own score in the orientation and each tag its influence on
// the axis. They add up to the side's value, and the dialog says so - unless
// an orientation hidden from takers brought a part of it. A row's own mark
// still opens the card of its orientation. Closing hands the focus back to
// the arrow.
export const NolanSideDialog = ({
  axisName,
  pole,
  side,
  direction,
  isOpen,
  onClose,
}: NolanSideDialogProps) => {
  const { i18n, t } = useLingui();
  const descriptionId = useId();
  const members = getSideMembers(pole);
  const total = getListedTotal(members, pole.entry.value);
  const rows = useSideRows(members, total);
  const description = useSideDescription(
    axisName,
    pole.entry.value,
    members.length > 1 && total === pole.entry.value,
  );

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
            {i18n._(SIDE_TITLES[direction][side])}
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
          <p id={descriptionId} className={INFO_DIALOG_TEXT_CLASS_NAME}>
            {description}
          </p>
          <ol data-testid="nolan-side-rows" className="flex flex-col gap-2">
            {rows.map((entry) => (
              <li key={entry.orientation.id}>
                <RankedRow entry={entry} />
              </li>
            ))}
          </ol>
        </div>
      </Modal>
    </DialogPortal>
  );
};
