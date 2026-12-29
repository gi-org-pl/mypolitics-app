import { Button, Modal } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { DialogPortal } from "@/components/shared/DialogPortal/DialogPortal";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import {
  INFO_DIALOG_CLASS_NAME,
  INFO_DIALOG_TEXT_CLASS_NAME,
  INFO_DIALOG_TITLE_CLASS_NAME,
} from "@/constants/dialog";
import { KeepOrientationEnd } from "./KeepOrientationEnd/KeepOrientationEnd";
import type { KeepOrientationModalProps } from "./KeepOrientationModal.types";
import { useKeptOrientations } from "./utils/useKeptOrientations";

// "Którą orientację zostawić?": a compass axis made regular keeps one
// orientation at each end. For every end that holds more, its name and its
// orientations as radio rows, the first one picked; "Zmień typ" makes the
// change with the picked ones, cancelling keeps the axis as it was. Escape
// cancels too, without closing the drawer the axis may be edited in.
export const KeepOrientationModal = ({
  isOpen,
  kind,
  ends,
  onConfirm,
  onCancel,
}: KeepOrientationModalProps) => {
  const { t } = useLingui();
  const kept = useKeptOrientations(ends);

  return (
    <DialogPortal>
      <Modal
        closeLabel={t`Zamknij okno`}
        isOpen={isOpen}
        onClose={onCancel}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;

          event.stopPropagation();
          onCancel();
        }}
        className={INFO_DIALOG_CLASS_NAME}
        title={
          <span className={INFO_DIALOG_TITLE_CLASS_NAME}>
            {t`Którą orientację zostawić?`}
          </span>
        }
        actions={
          <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="outlined"
              variant="primary"
              onClick={onCancel}
              className={TALL_OUTLINED_BUTTON_CLASS_NAME}
            >
              {t`Anuluj`}
            </Button>
            <Button
              type="primary"
              variant="primary"
              onClick={() => onConfirm(kept.values)}
              className={TALL_BUTTON_CLASS_NAME}
            >
              {t`Zmień typ`}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <p className={INFO_DIALOG_TEXT_CLASS_NAME}>
            <Trans>
              Zwykła oś ma jedną orientację na każdym końcu. Pozostałe znikną z
              tej osi, ale zostaną w quizie.
            </Trans>
          </p>
          {ends.map((end) => (
            <KeepOrientationEnd
              key={end.side}
              kind={kind}
              end={end}
              keptId={kept.values[end.side]}
              onKeep={(id) => kept.keep(end.side, id)}
            />
          ))}
        </div>
      </Modal>
    </DialogPortal>
  );
};
